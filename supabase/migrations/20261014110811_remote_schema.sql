SET local check_function_bodies = off;

CREATE TABLE "public"."Activitati" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "nume"        text                     NOT NULL,
  "descriere"   text                     NOT NULL,
  "daily_limit" integer,
  "icon_key"    text,
  CONSTRAINT "Activitati_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."Activitati"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."TaskuriEfectuate" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "id_utilizator"   uuid                     NOT NULL,
  "id_activitate"   uuid                     NOT NULL,
  "data_efectuarii" date                     NOT NULL,
  "created_at"      timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "TaskuriEfectuate_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."TaskuriEfectuate"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."Utilizatori" (
  "id"                       uuid                     NOT NULL,
  "created_at"               timestamp with time zone NOT NULL DEFAULT now(),
  "trebuie_schimbata_parola" boolean                  NOT NULL DEFAULT true,
  "name"                     text,
  CONSTRAINT "Utilizator_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."Utilizatori"
  ENABLE ROW LEVEL SECURITY;

CREATE TYPE "public"."rol_utilizator" AS ENUM (
  'MEMBRU',
  'ADMIN'
);

ALTER TABLE "public"."Utilizatori"
  ADD COLUMN "rol" public.rol_utilizator NOT NULL DEFAULT 'MEMBRU'::public.rol_utilizator;

CREATE TYPE "public"."status_activitate" AS ENUM (
  'ACTIV',
  'INACTIV'
);

ALTER TABLE "public"."Activitati"
  ADD COLUMN "status" public.status_activitate NOT NULL DEFAULT 'ACTIV'::public.status_activitate;

CREATE TYPE "public"."status_utilizator" AS ENUM (
  'ACTIV',
  'INACTIV'
);

ALTER TABLE "public"."Utilizatori"
  ADD COLUMN "status" public.status_utilizator NOT NULL DEFAULT 'ACTIV'::public.status_utilizator;

CREATE OR REPLACE FUNCTION public.delete_task (
  p_id_task uuid
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
DECLARE 
    v_rol text;
    v_task_owner uuid;
BEGIN 

IF auth.uid() IS NULL THEN 
    RAISE EXCEPTION 'User neutentificat!';
END IF;

IF NOT EXISTS (
    SELECT 1 
    FROM public."Utilizatori"
    WHERE id=auth.uid() AND status='ACTIV'
) THEN RAISE EXCEPTION 'Utilziatorul fie nu exista, fie este inactiv!';
END IF;

--Verificare daca id_task este null

IF p_id_task IS NULL THEN
    RAISE EXCEPTION 'Id-ul taskului este gol!';
END IF;

--Verificare owner

SELECT id_utilizator
INTO v_task_owner
FROM public."TaskuriEfectuate"
WHERE id=p_id_task
FOR UPDATE;

IF NOT FOUND THEN
    RAISE EXCEPTION 'Taskul nu exista!';
END IF;

--Aflare rol utilizator 

SELECT rol::text
INTO v_rol
FROM public."Utilizatori"
WHERE id=auth.uid();

--Verificare ce rol este si in functie de asta primeste acces la delete 


IF  v_rol = 'MEMBRU' THEN 
    
     IF v_task_owner IS DISTINCT FROM auth.uid() THEN
            RAISE EXCEPTION 'Nu ai dreptul sa stergi acest task!';
    END IF;


ELSIF v_rol = 'ADMIN' THEN 
     NULL;
ELSE 
    
    RAISE EXCEPTION 'Utilizatorul are un rol invalid!';

END IF;


DELETE FROM public."TaskuriEfectuate"
WHERE id=p_id_task;



--?Blocare randuri din taskuri?
END;
$function$;

REVOKE ALL ON FUNCTION "public"."delete_task"(uuid) FROM PUBLIC, "anon";

CREATE OR REPLACE FUNCTION public.get_activity_counts (
  p_date date
)
  RETURNS TABLE (
    id_activity     uuid,
    completed_count bigint
  )
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
BEGIN
  
  IF auth.uid() IS NULL THEN 
   RAISE EXCEPTION 'Utilizator neutentificat!';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public."Utilizatori"
    WHERE id = auth.uid()
      AND status = 'ACTIV'
) THEN
    RAISE EXCEPTION 'Utilizatorul nu este activ';
END IF;

 IF p_date IS NULL THEN
    RAISE EXCEPTION 'Data lipseste!';
 END IF;

  RETURN QUERY
SELECT
    t.id_activitate,
    COUNT(*)
FROM public."TaskuriEfectuate" AS t
WHERE t.data_efectuarii = p_date
GROUP BY t.id_activitate;

END;
$function$;

CREATE OR REPLACE FUNCTION public.get_all_tasks()
  RETURNS TABLE (
    id_task         uuid,
    id_activitate   uuid,
    id_posesor_task uuid,
    user_name       text,
    data_efectuarii date,
    created_at      timestamp with time zone,
    activity_name   text,
    icon_key        text
  )
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
BEGIN

    IF auth.uid() IS NULL THEN
        RAISE EXCEPTION 'Utilizator neautentificat!';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM public."Utilizatori" AS u
        WHERE u.id = auth.uid()
          AND u.status = 'ACTIV'
    ) THEN
        RAISE EXCEPTION 'Utilizatorul are contul inactiv!';
    END IF;


    RETURN QUERY

    SELECT
        a.id,
        a.id_activitate,
        a.id_utilizator,
        c.name::text,
        a.data_efectuarii,
        a.created_at,
        b.nume::text,
        b.icon_key::text

    FROM public."TaskuriEfectuate" AS a

    JOIN public."Activitati" AS b
        ON a.id_activitate = b.id

    JOIN public."Utilizatori" AS c
        ON c.id = a.id_utilizator

    ORDER BY
        a.data_efectuarii DESC,
        a.created_at DESC;

END;
$function$;

CREATE OR REPLACE FUNCTION public.get_all_users()
  RETURNS TABLE (
    p_id                       uuid,
    p_name                     text,
    p_rol                      text,
    p_status                   text,
    p_trebuie_schimbata_parola boolean,
    p_email                    text
  )
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
DECLARE 
  v_rol text;
BEGIN

  IF auth.uid() IS NULL THEN 
    RAISE EXCEPTION 'Utilizator neautentificat!';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public."Utilizatori"
    WHERE id=auth.uid() AND status='ACTIV'
  ) THEN RAISE EXCEPTION 'Utilizator inactiv!';
  END IF;


  --Verificare rol user
  SELECT rol::text
  INTO v_rol
  FROM public."Utilizatori"
  WHERE id=auth.uid();

  IF v_rol IS DISTINCT FROM 'ADMIN' THEN 
    RAISE EXCEPTION 'Utilizatorul este neautorizat!';
  END IF ; 

  RETURN QUERY 
  SELECT  u.id,
          u.name,
          u.rol::text,
          u.status::text,
          u.trebuie_schimbata_parola,
          a.email::text
  FROM public."Utilizatori" u 
    JOIN auth.users a ON u.id=a.id;


END;
$function$;

REVOKE ALL ON FUNCTION "public"."get_all_users"() FROM PUBLIC, "anon";

CREATE OR REPLACE FUNCTION public.get_last_done_activities()
  RETURNS TABLE (
    id              uuid,
    user_name       text,
    data_efectuarii date,
    icon_key        text,
    activity_name   text
  )
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
BEGIN

IF auth.uid() IS NULL THEN 
    RAISE EXCEPTION 'Utilizator neautentificat!';
END IF;

IF NOT EXISTS (
    SELECT 1 
    FROM public."Utilizatori" as a
    WHERE a.id=auth.uid() AND a.status='ACTIV'
) THEN 
    RAISE EXCEPTION 'Utilziatorul are contul inactiv!';
END IF;

RETURN QUERY
SELECT DISTINCT ON (a.id)
    a.id,
    c.name,
    b.data_efectuarii,
    a.icon_key,
    a.nume
FROM public."Activitati"  as a 
    LEFT JOIN  public."TaskuriEfectuate" as b ON a.id=b.id_activitate
    LEFT JOIN  public."Utilizatori" as c ON c.id=b.id_utilizator
WHERE a.status='ACTIV'
ORDER BY
    a.id,
    b.data_efectuarii DESC,
    b.created_at DESC,
    b.id DESC;

END;
$function$;

CREATE OR REPLACE FUNCTION public.get_users_for_history_filter()
  RETURNS TABLE (
    p_id   uuid,
    p_name text
  )
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
BEGIN

    IF auth.uid() IS NULL THEN 
        RAISE EXCEPTION 'User neautentificat!';
    END IF;

    IF NOT EXISTS (
        SELECT 1 
        FROM public."Utilizatori"
        WHERE id = auth.uid()
          AND status = 'ACTIV'
    ) THEN
        RAISE EXCEPTION 'Utilizatorul fie nu exista, fie este inactiv!';
    END IF;

    RETURN QUERY 
    SELECT u.id, u.name
    FROM public."Utilizatori" u
    WHERE u.status = 'ACTIV';

END;
$function$;

REVOKE ALL ON FUNCTION "public"."get_users_for_history_filter"() FROM PUBLIC, "anon";

CREATE OR REPLACE FUNCTION public.register_tasks (
  p_activities_id uuid[],
  p_date          date
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
DECLARE 
  v_activity_id uuid;
  v_daily_limit integer;
  v_completed_count integer;
  v_activity_name text;
BEGIN

  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Utilizator neautentificat';
  END IF;

  IF NOT EXISTS (
    SELECT 1 
    FROM  public."Utilizatori" 
    WHERE id=auth.uid() AND status='ACTIV'
  ) THEN RAISE EXCEPTION 'Utilizatorul nu este activ';
  END IF ; 


  IF p_date IS NULL THEN 
    RAISE EXCEPTION 'Data lipseste!';
  END IF;

  IF p_date > (now() AT TIME ZONE 'Europe/Bucharest')::date THEN
    RAISE EXCEPTION 'Data este invalida!';
  END IF;

  IF p_activities_id IS NULL OR cardinality(p_activities_id) = 0 THEN 
    RAISE EXCEPTION 'Nu exista activitati selectate!';
  END IF; 

  FOR v_activity_id IN
    SELECT id
    FROM public."Activitati"
    WHERE id = ANY(p_activities_id)
    ORDER BY id
LOOP
    PERFORM 1 
    FROM public."Activitati"
    WHERE id = v_activity_id
    FOR UPDATE;
  END LOOP;
  FOREACH v_activity_id IN ARRAY p_activities_id
  LOOP
    IF v_activity_id IS NULL THEN
    RAISE EXCEPTION 'ID-ul activitatii lipseste!';
    END IF;

    IF cardinality(array_positions(p_activities_id, v_activity_id)) > 1 THEN
    RAISE EXCEPTION 'Aceeasi activitate a fost selectata de mai multe ori!';

END IF;
   IF NOT EXISTS( 
    SELECT 1 
    FROM public."Activitati"
    WHERE id=v_activity_id AND status='ACTIV'
   ) THEN RAISE EXCEPTION 'Activitatea selectata este invalida!';
   END IF ; 

  SELECT daily_limit
  INTO v_daily_limit 
  FROM public."Activitati"
  WHERE id = v_activity_id;

  SELECT nume 
  INTO v_activity_name
  FROM public."Activitati"
  WHERE id = v_activity_id;


  SELECT COUNT(*)
  INTO v_completed_count
  FROM public."TaskuriEfectuate"
  WHERE data_efectuarii = p_date AND id_activitate = v_activity_id;

  IF v_daily_limit IS NOT NULL
   AND v_completed_count >= v_daily_limit THEN
    RAISE EXCEPTION 'Limita activitatii "%" a fost atinsa!', v_activity_name;
END IF;
END LOOP;

INSERT INTO public."TaskuriEfectuate" (
    id_utilizator,
    id_activitate,
    data_efectuarii
)
SELECT
    auth.uid(),
    unnest(p_activities_id),
    p_date;
 

END;
$function$;

CREATE OR REPLACE FUNCTION public.update_task (
  p_id_task       uuid,
  p_id_activitate uuid,
  p_date          date
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
DECLARE
    v_rol text;
    v_task_owner uuid;
    v_daily_limit integer;
    v_count_activity bigint;

BEGIN

    -- 1. Verificam autentificarea

    IF auth.uid() IS NULL THEN
        RAISE EXCEPTION 'Utilizator neautentificat!';
    END IF;


    -- 2. Verificam daca utilizatorul este activ

    IF NOT EXISTS (
        SELECT 1
        FROM public."Utilizatori"
        WHERE id = auth.uid()
          AND status = 'ACTIV'
    ) THEN
        RAISE EXCEPTION 'Utilizatorul nu este activ!';
    END IF;


    -- 3. Validam parametrii

    IF p_id_task IS NULL THEN
        RAISE EXCEPTION 'ID-ul taskului lipseste!';
    END IF;

    IF p_id_activitate IS NULL THEN
        RAISE EXCEPTION 'ID-ul activitatii lipseste!';
    END IF;

    IF p_date IS NULL THEN
        RAISE EXCEPTION 'Data lipseste!';
    END IF;

    IF p_date > (now() AT TIME ZONE 'Europe/Bucharest')::date THEN
        RAISE EXCEPTION 'Data nu poate fi in viitor!';
    END IF;


    -- 4. Blocam taskul si retinem proprietarul

    SELECT id_utilizator
    INTO v_task_owner
    FROM public."TaskuriEfectuate"
    WHERE id = p_id_task
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Taskul trimis nu exista!';
    END IF;


    -- 5. Citim rolul utilizatorului

    SELECT rol::text
    INTO v_rol
    FROM public."Utilizatori"
    WHERE id = auth.uid();


    -- 6. Verificam dreptul de editare

    IF v_rol = 'MEMBRU' THEN

        IF v_task_owner IS DISTINCT FROM auth.uid() THEN
            RAISE EXCEPTION 'Nu ai dreptul sa editezi acest task!';
        END IF;

    ELSIF v_rol = 'ADMIN' THEN

        NULL;

    ELSE

        RAISE EXCEPTION 'Rolul utilizatorului este invalid!';

    END IF;


    -- 7. Blocam activitatea selectata si citim limita

    SELECT daily_limit
    INTO v_daily_limit
    FROM public."Activitati"
    WHERE id = p_id_activitate
      AND status = 'ACTIV'
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Activitatea nu exista sau este inactiva!';
    END IF;


    -- 8. Numaram taskurile existente pentru activitate si data

    SELECT COUNT(*)
    INTO v_count_activity
    FROM public."TaskuriEfectuate"
    WHERE data_efectuarii = p_date
      AND id_activitate = p_id_activitate
      AND id <> p_id_task;


    -- 9. Verificam limita zilnica

    IF v_daily_limit IS NOT NULL
       AND v_count_activity >= v_daily_limit THEN

        RAISE EXCEPTION
            'Activitatea depaseste limita zilnica pentru acea data!';

    END IF;


    -- 10. Actualizam taskul

    UPDATE public."TaskuriEfectuate"
    SET
        data_efectuarii = p_date,
        id_activitate = p_id_activitate
    WHERE id = p_id_task;

END;
$function$;

REVOKE ALL ON FUNCTION "public"."update_task"(uuid, uuid, date) FROM PUBLIC, "anon";

ALTER TABLE "public"."TaskuriEfectuate"
  ADD CONSTRAINT "TaskuriEfectuate_id_activitate_fkey" FOREIGN KEY (id_activitate) REFERENCES public."Activitati"(id);

ALTER TABLE "public"."Utilizatori"
  ADD CONSTRAINT "Utilizator_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id);

ALTER TABLE "public"."TaskuriEfectuate"
  ADD CONSTRAINT "TaskuriEfectuate_id_utilizator_fkey" FOREIGN KEY (id_utilizator) REFERENCES public."Utilizatori"(id);

CREATE POLICY "Active users can select allowed activities" ON "public"."Activitati"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public."Utilizatori" u
  WHERE
    ((u.id = auth.uid()) AND (u.status = 'ACTIV'::public.status_utilizator) AND (("Activitati".status = 'ACTIV'::public.status_activitate) OR (u.rol =
    'ADMIN'::public.rol_utilizator))))));

CREATE POLICY "User can read own profile" ON "public"."Utilizatori"
  FOR SELECT
  TO "authenticated"
  USING ((auth.uid() = id));

GRANT EXECUTE ON FUNCTION "public"."delete_task"(uuid) TO "authenticated";

REVOKE ALL ON FUNCTION "public"."delete_task"(uuid) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."delete_task"(uuid) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."delete_task"(uuid) TO "service_role";

REVOKE ALL ON FUNCTION "public"."get_activity_counts"(date) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."get_activity_counts"(date) TO "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."get_activity_counts"(date) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_activity_counts"(date) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_activity_counts"(date) TO "service_role";

REVOKE ALL ON FUNCTION "public"."get_all_tasks"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."get_all_tasks"() TO "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."get_all_tasks"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_all_tasks"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_all_tasks"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."get_all_users"() TO "authenticated";

REVOKE ALL ON FUNCTION "public"."get_all_users"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_all_users"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_all_users"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."get_last_done_activities"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."get_last_done_activities"() TO "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."get_last_done_activities"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_last_done_activities"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_last_done_activities"() TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."get_users_for_history_filter"() TO "authenticated";

REVOKE ALL ON FUNCTION "public"."get_users_for_history_filter"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_users_for_history_filter"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_users_for_history_filter"() TO "service_role";

REVOKE ALL ON FUNCTION "public"."register_tasks"(uuid[], date) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."register_tasks"(uuid[], date) TO "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."register_tasks"(uuid[], date) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."register_tasks"(uuid[], date) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."register_tasks"(uuid[], date) TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."update_task"(uuid, uuid, date) TO "authenticated";

REVOKE ALL ON FUNCTION "public"."update_task"(uuid, uuid, date) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."update_task"(uuid, uuid, date) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."update_task"(uuid, uuid, date) TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."Activitati" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."Activitati" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."Activitati" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."Activitati" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."TaskuriEfectuate" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."TaskuriEfectuate" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."TaskuriEfectuate" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."TaskuriEfectuate" TO "service_role";

REVOKE ALL ON TABLE "public"."Utilizatori" FROM "anon";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE ON TABLE "public"."Utilizatori" TO "anon";

REVOKE ALL ON TABLE "public"."Utilizatori" FROM "authenticated";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE ON TABLE "public"."Utilizatori" TO "authenticated";

REVOKE ALL ON TABLE "public"."Utilizatori" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."Utilizatori" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."Utilizatori" TO "service_role";

