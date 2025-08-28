class pessoa{
    constructor(nome,cpf,idade){
        this.nome=nome;
        this.cpf=idade;
        this.idade=idade;
    }
}
 //criando class
class fornecedor{
    
let nome;
let fone;

//criando construtor
constructor(nome="sem nome", fone="(00)00000-0000"){
    this.nome=nome; 
    this.fone=fone;   
}
//criando os metodos setters
SetNome(nome){
    this.nome=nome;

}
SetFone(fone){
    this.fone=fone;
}
//criando gettter
GetNome(){
    return this.nome;
}
GetFone(){
    return this.Fone;
}
}
//testando a class fornecedor 

console.log("testando a class fornecedor")

//criando um objeto(instancia) com dados iniciais 

///////criar varivel////////

const f1 = new fornecedor("tecidos" & cia "," 11-33333-4444)

