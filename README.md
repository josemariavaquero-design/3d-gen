
# 3D Analyst Gen Pro

Visual Systems for professional 3D prompt engineering.

## 🚀 Despliegue Rápido

### En Vercel
1. Sube este código a un repositorio de GitHub.
2. En Vercel, importa el proyecto.
3. **IMPORTANTE**: Ve a la pestaña "Settings" -> "Environment Variables" de tu proyecto en Vercel.
4. Añade una variable llamada `API_KEY` con tu clave de Google Gemini.
5. Haz clic en "Deploy".

### Configuración de Seguridad
Este proyecto utiliza `process.env.API_KEY` para las llamadas al motor de IA. En desarrollo local, asegúrate de tener configurado tu entorno. En producción, Vercel inyectará la clave automáticamente si la has configurado en su panel.

## 🛠️ Stack Técnico
- **React 19** con Tailwind CSS.
- **Google Gemini API** para renderizado de imágenes y vídeo (Veo 3.1).
- **Lucide React** para iconografía técnica.
- **Glassmorphism UI** (Estilo iOS Crystal).

## 📂 Formatos de Exportación
- **Blender (.py)**: Scripts de automatización para escenas 3D.
- **Houdini (.txt)**: Atributos VEX para geometría procedimental.
- **JSON CAD Data**: Volcado total de parámetros para pipelines externos.
