# Ampliación B. Gestión de datos de investigación: FAIR, licencias y repositorios
# Competencias digitales para el uso de la información
# Pablo Sánchez-Núñez (UC3M) · https://doi.org/10.5281/zenodo.24515144
# Licencia del código: MIT · Libro: https://pablosancheznunez.com/competencias-informacion/
#
# Script con todo el código del capítulo, para ejecutarlo en RStudio o Positron.
# Los ejercicios tienen huecos (______): complétalos y compara con el libro.

# Descarga de los datos del capítulo a la carpeta datos/
dir.create("datos", showWarnings = FALSE)
if (!file.exists("datos/encuesta.csv")) download.file("https://pablosancheznunez.com/competencias-informacion/datos/encuesta.csv", "datos/encuesta.csv", mode = "wb")


# ----------------------------------------------------------------------
# 3. Organizar y nombrar
# ----------------------------------------------------------------------
nombres <- c("2025-03-14_encuesta_v1.csv", "encuesta final DEFINITIVA.xlsx",
             "2025-03-20_encuesta_limpia.csv", "datos_año2.csv")
patron <- "^\\d{4}-\\d{2}-\\d{2}_[a-z0-9_]+(_v\\d+)?\\.[a-z]+$"
data.frame(nombre = nombres, cumple = grepl(patron, nombres))


# ----------------------------------------------------------------------
# Ejercicio B.1
# ----------------------------------------------------------------------
# (preparación del ejercicio)
nombres <- c("2025-03-14_encuesta_v1.csv", "encuesta final DEFINITIVA.xlsx",
             "2025-03-20_encuesta_limpia.csv", "datos_año2.csv")
patron <- "^\\d{4}-\\d{2}-\\d{2}_[a-z0-9_]+(_v\\d+)?\\.[a-z]+$"

# EJERCICIO: completa los huecos ______
sum(______(patron, nombres))


# ----------------------------------------------------------------------
# 4. Documentar: README y diccionario de datos
# ----------------------------------------------------------------------
e <- read.csv("datos/encuesta.csv")
diccionario <- data.frame(
  variable  = names(e),
  tipo      = sapply(e, class),
  perdidos  = colSums(is.na(e)),
  ejemplo   = sapply(e, function(x) as.character(x[!is.na(x)][1])),
  descripcion = c("Identificador seudonimizado del participante", "Edad en años",
                  "Grado que cursa", "Horas diarias de uso del móvil (autoinformadas)",
                  "Nota media del expediente (5-10)"),
  row.names = NULL)
diccionario


# ----------------------------------------------------------------------
# Ejercicio B.2
# ----------------------------------------------------------------------
# (preparación del ejercicio)
e <- read.csv("datos/encuesta.csv")

# EJERCICIO: completa los huecos ______
sum(______(e))
