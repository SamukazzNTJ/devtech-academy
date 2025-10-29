# Usa a imagem oficial do Nginx (servidor web leve) como base
FROM nginx:latest

# Remove a página de boas-vindas padrão do Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copia todo o conteúdo da sua pasta de projeto (index.html, script.js, etc.)
# para o diretório de serviço do Nginx dentro do container
COPY . /usr/share/nginx/html

# A porta 80 é a porta que o Nginx usa dentro do container
EXPOSE 80