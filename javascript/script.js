
const usuario = 'admin';
const senha = 'admin';
let acesso = false;

if( usuario == 'admin' && senha== 'admin'){
    acesso = true 
    window.location.href = "/pages/home.html"

}else{
    console.log('Acesso negado')
    window.history.back()
}

