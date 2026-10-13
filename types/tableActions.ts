
export type TableActionsProps ={
    onConfirmDelete: () => Promise<boolean>;
    onEditOption: () => void;
    message : string;
}