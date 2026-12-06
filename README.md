# Práctica final DevOps CI/CD

Aplicación web **Hola Mundo** construida con Node.js y Express. El proyecto demuestra un flujo completo:

1. Código fuente en GitHub.
2. Pruebas unitarias con el ejecutor nativo de Node.js.
3. Imagen reproducible con Docker.
4. Integración y entrega continua con GitHub Actions.
5. Publicación de la imagen en Docker Hub.
6. Despliegue de producción en Render.

## Ejecución local

Requisitos: Node.js 20 o superior.

```bash
npm ci
npm test
npm start
```

La aplicación estará disponible en <http://localhost:3000> y el endpoint de salud en <http://localhost:3000/health>.

## Ejecución con Docker

```bash
docker build -t hola-mundo-devops-ci-cd .
docker run --rm -p 3000:3000 hola-mundo-devops-ci-cd
```

## Configuración de GitHub Actions

El workflow `.github/workflows/ci-cd.yml` se ejecuta en cada pull request para validar el código y en cada push a `main` para construir y publicar la imagen y activar Render.

Crear estos secretos en **Settings → Secrets and variables → Actions**:

| Secreto | Uso |
| --- | --- |
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Access Token de Docker Hub |
| `RENDER_DEPLOY_HOOK_URL` | Deploy Hook del servicio de Render |

## Configuración de Render

En Render se crea un servicio **Web Service** desde este repositorio, usando el `Dockerfile`. El archivo `render.yaml` deja definida la configuración base y `/health` como comprobación de salud. Después de crear el servicio, copiar su **Deploy Hook** como el secreto `RENDER_DEPLOY_HOOK_URL`.

## Enlaces de entrega

- Repositorio público: <https://github.com/osenrey-code/hola-mundo-devops-ci-cd>
- Aplicación en producción: pendiente de crear el servicio en Render y configurar el secreto `RENDER_DEPLOY_HOOK_URL`.
