export function Cliente():void{

class Cliente{

nome:string
idade:string
CPF:string
Endereço:string
medidas:string


constructor(
    none_client:string,idade_client:string,CPF_client:string,Endereço_client:string,medidas_client:string

){
    this.nome=none_client
    this.idade=idade_client
    this.CPF=CPF_client
    this.Endereço=Endereço_client
    this.medidas=medidas_client
    
    let novoCliente:Cliente = new Cliente("Informe: nome","idade: ","CPF: ","Endereço","Medidas: ")
}
}


class Roupas{

        material:string
        preço:number
        modelo:string|number
        marka:string
        tamanho:string
        

        constructor(

            materia:string,valor:number,modelo:string|number,marka_rou:string,tamanho_cliente:string,

        ){
            this.material=materia
            this.preço=valor
            this.modelo=modelo
            this.marka=marka_rou
            this.tamanho=tamanho_cliente
            
        }
    }

    


}