const productos = [
 {id:1, nombre:'Vasija Artesanal', precio:30000},
 {id:2, nombre:'Collar Hecho a Mano', precio:20000},
 {id:3, nombre:'Bolso Tejido', precio:45000}
];

function mostrarProductos(idContenedor){
 const cont = document.getElementById(idContenedor);
 if(!cont) return;
 cont.innerHTML='';
 productos.forEach(p=>{
   cont.innerHTML += `<div class="col-md-4">
     <div class="card p-3">
       <h5>${p.nombre}</h5>
       <p>Precio: $${p.precio}</p>
       <button class="btn btn-success">Agregar</button>
     </div></div>`;
 });
}

mostrarProductos('lista-productos');
mostrarProductos('catalogo');