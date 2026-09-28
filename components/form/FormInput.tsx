

type FormInputProps={
    label : string,
    placeholder: string
}
export default function FormInput({label, placeholder}: FormInputProps){
    
    return(
        

    <div className="w-full flex flex-col gap-1">
        <label className="text-[#601D49] text-sm font-semibold">
            {label}
        </label>

        <input
            type="text"
            placeholder={placeholder}
            className="
                w-full
                rounded-xl
                border border-[#E7C9D5]
                bg-[#FFF9F9]
                px-5 py-2
                text-[#601D49]
                placeholder:text-[#B38A9B]
                outline-none
                transition
                focus:border-[#A35C7A]
                focus:ring-2
                focus:ring-[#A35C7A]/20
            "
        />
    </div>

    )
}