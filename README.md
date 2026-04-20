# creá un archivo .env con este formato y ponelo en global(no en src/):
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=tu_db

# vas a necesitar instalarte PostgreSql
es mas facil visualizar los cambios son PgAdmin 4

# para filtrar por producto
GET http://localhost:3000/productos/filtro?nombre=Hamburguesas

# para filtrar por categoria
GET http://localhost:3000/productos/filtro?categoria=Alimentos

# para filtrar por ambos
GET http://localhost:3000/productos/filtro?nombre=Hamburguesas&categoria=Alimentos