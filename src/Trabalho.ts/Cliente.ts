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
    window.alert(`Cliente cadastrado com susseso!
        Cliente ${this.nome} | Possui idade ${this.idade} | Possuidor do CPF ${this.CPF} | Mora ${this.Endereço} | Possuir as medidas ${this.medidas}`)
}

}

let listaClient:Cliente[] = []
let novoCliente:Cliente
let continuar=""

while(continuar!="N"){

    let nomeClient:string,idade_client:number,CPF_client:string,Endereço_client:string,medidas_client:string

    nomeClient=String(prompt("Informe o seu nome: "))
    idade_client=Number(prompt("Informe sua idade: "))
    CPF_client=String(prompt("Informe seu CPF: "))
    Endereço_client=String(prompt("Informe o endereço seu endereço: "))
    medidas_client=String(prompt("Informe as suas Medidas: "))
    

    novoCliente = new Cliente(nomeClient,idade_client,CPF_client,Endereço_client,medidas_client)

    listaClient.push(novoCliente)


    continuar=String(prompt("Quer cadastrar outro cliente? S-sim ou N-não ")).toLocaleUpperCase()


    for(let clin of listaClient){
        clin.MostraCliente()
    }
}




}