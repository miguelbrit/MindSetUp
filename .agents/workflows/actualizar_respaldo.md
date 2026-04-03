---
description: Actualizar el archivo respaldo.sql después de cambios en la base de datos
---

Cada vez que realices un cambio en la estructura de la base de datos (DDL) o añadas datos críticos en Supabase para el proyecto **MindSetUp**, debes actualizar el archivo `respaldo.sql`.

### Pasos para actualizar:

1.  **Listar Tablas y Esquemas**: Usa `mcp_supabase-mcp-server_list_tables` para verificar cambios en la estructura.
2.  **Verificar Políticas (RLS)**: Usa `execute_sql` con `SELECT * FROM pg_policies WHERE schemaname = 'public';` para capturar nuevas políticas.
3.  **Exportar Datos Críticos**: Si se han añadido nuevas frases o datos maestros, usa `execute_sql` para obtener los `INSERT` correspondientes.
4.  **Actualizar respaldo.sql**: Sobrescribe el archivo `respaldo.sql` con el contenido actualizado, asegurándote de usar `IF NOT EXISTS` y `ON CONFLICT DO NOTHING` para que el script sea re-ejecutable.

*Nota: Este proceso es manual ya que no hay un disparador automático desde el MCP.*
