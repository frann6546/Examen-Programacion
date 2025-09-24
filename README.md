# Examen - Backend con Node.js, Express y Docker

Este proyecto es una API REST para gestionar usuarios, productos y pedidos.

## Instalación y ejecución

1. Clonar este repositorio
2. Dirigirse a la carpeta del proyecto
cd UTNExamen
3. Levantar contenedores
docker-compose up -d
4. Instalar dependencias
npm install
5. iniciar el sevidor
npm start
6. Para ver la BDD en adminer
URL: http://localhost:8080
Servidor: mysql
Usuario: frann
Password: frann123
Base de datos: utn_examen

7. POSTMAN

Endpoints principales

## Usuarios
POST http://localhost:3000/api/usuarios/login (inicia sesion como superadmin)
{
  "email": "superadmin@gmail.com",
  "password": "123456"
}

POST http://localhost:3000/api/usuarios/register (registra usuario)
{
  "nombre": "Fran",
  "email": "fran@gmail.com",
  "password": "123",
  "rol": "user"
}


POST http://localhost:3000/api/usuarios/login (loguin de usuario)
{
  "email": "fran@gmail.com",
  "password": "123"
}

GET http://localhost:3000/api/usuarios  listar usuarios


DELETE http://localhost:3000/api/usuarios/:id  borrar usuario (solo superAdmin)

## Productos

POST http://localhost:3000/api/productos  crear producto (admin/superAdmin)
{
  "nombre": "Silo metálico",
  "descripcion": "Silo para granos",
  "precio": 150000,
  "stock": 5
}


GET http://localhost:3000/api/productos  (listar productos)

## Pedidos

POST http://localhost:3000/api/pedidos  crear pedido (usuario autenticado)
{
  "usuario_id": 2,
  "productos": [
    { "producto_id": 1, "cantidad": 2 },
    { "producto_id": 2, "cantidad": 1 }
  ]
}


GET http://localhost:3000/api/pedidos  (listar pedidos)