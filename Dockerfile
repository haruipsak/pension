FROM nginx:stable-alpine
ENV PORT=8082
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY site /usr/share/nginx/html
EXPOSE 8082
