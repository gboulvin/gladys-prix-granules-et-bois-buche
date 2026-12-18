# Prix granulés et bois bûche

Índice de precios de pellets (Propellet / ADEME) para seguir el coste de calefacción de leña

## Instalación

En Gladys, abra **Integraciones**, luego la tienda de integraciones externas, busque **Prix granulés et bois bûche** y haga clic en **Instalar**.

## Configuración

Abra la pestaña **Configuración**. El único ajuste es el intervalo de actualización (6 horas por defecto: el índice cambia una vez por trimestre). El botón **Probar la fuente Propellet** comprueba que el índice se puede leer. No hace falta cuenta ni clave de API. El servicio es solo en la nube y cubre Francia.

## Dispositivos

Busque dispositivos y añada **Propellet pellet price index**. Tiene un sensor por precio, en euros con IVA, con historial: a granel (€/t), saco de 15 kg, palé y coste de la energía por kWh en saco y a granel. Los valores proceden del índice nacional trimestral publicado por Propellet con el CEEB; la leña aún no está cubierta.

## Escenas y paneles

- Disparador **Nuevo índice de precios de pellets**: se emite cuando aparece el índice de un nuevo trimestre. Variables: periodo, precio a granel, precio del saco, precio a granel anterior.
- Acción **Actualizar precios de pellets**: lee el índice ahora. Salidas: periodo, precio a granel, precio del saco.
- Widget **Precios de pellets**: precios en directo y botón de actualizar.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra una incidencia en el [repositorio de GitHub](https://github.com/gboulvin/gladys-prix-granules-et-bois-buche/issues).
