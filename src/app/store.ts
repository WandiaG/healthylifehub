import { signalStore, withComputed, withState } from "@ngrx/signals";
import { ProductModel } from "../models/product";

export type EcommerceState = {
    products : ProductModel[];
    category : string;
}

export const EcomerceStore = signalStore(
    withState({
        products : [
            
        ]
    })
   



   
)