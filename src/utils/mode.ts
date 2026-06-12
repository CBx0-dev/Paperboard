import {ref, type Ref} from "vue";

export interface ModeAPI {
    editMode: Ref<boolean>;    
}

const editMode = ref(false);

export function useMode(): ModeAPI {
    return {
        editMode
    }
}