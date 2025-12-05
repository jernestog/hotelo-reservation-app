export interface Hotel {
    id : string,
    img : string,
    name : string,
    description : string,
    address: string,
}

export interface Reservation {
    id : string,
    clientName : string,
    clientMail : string,
    hotel : string,
    initialDate : string,
    endDate : string,
}

export type DispatchActionsType  =   { type : 'setHotels', payload: Hotel[] | [] }       
                                   | { type : 'addReservation' , payload : Reservation }
                                   | { type : 'updateReservation', payload : {id : string, reservation : Reservation} }
                                   | { type : 'saveData'}

