export function Cliente():void{

class Cliente{

nome:string
idade:number
CPF:string
Endereço:string
medidas:string


constructor(
    nome_client:string,idade_client:number,CPF_client:string,Endereço_client:string,medidas_client:string

){
    this.nome=nome_client
    this.idade=idade_client
    this.CPF=CPF_client
    this.Endereço=Endereço_client
    this.medidas=medidas_client
    
}
MostraCliente():void{
    window.alert(``)
}

}

let nomeClient:string,idade_client:number,CPF_client:number,Endereço_client:string,medidas_client:string
let continuar=""

while(continuar!="N"){
nomeClient=String(prompt("Informe o seu nome: "))
idade_client=Number(prompt("Informe sua idade: "))
CPF_client=Number(prompt("Informe seu CPF: "))
medidas_client=String(prompt("Informe as suas Medidas: "))
continuar=String(prompt("Quer cadastrar outro cliente? "))

let novoCliente:Cliente = new Cliente(nomeClient,idade_client,CPF_client,Endereço_client,medidas_client)
}


let listaClient [] = []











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