import  mServicio  from "./mServicio.js";

export class mProduccionMusical extends mServicio {

    constructor({
        nombreCliente,
        horaReservada,
        tipoServicio,
    }: {
        nombreCliente: string;
        horaReservada: number;
        tipoServicio: string;
    }) {
        super({ nombreCliente, horaReservada, tipoServicio });
    }
    descuento(): number {
        if (this.horaReservada > 3){
            return ((super.montoTotal() + this.horaReservada * 5) * 0.10);
        }
        return 0;
    }

    override montoTotal(): number {
        return super.montoTotal() + (this.horaReservada * 5) - this.descuento();
    }
    override servicio(): string {
        return "Musical";
    }
    override respaldoTemporal(): number {
        return this.horaReservada * 4;
    }

}  
