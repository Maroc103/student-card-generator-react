import { SHOW } from "./types"

export const show=async (user,dispatch) =>{
    return dispatch ({
        type:SHOW,
        user:user
    })
}