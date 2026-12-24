# Ampliación A. La revisión sistemática de la literatura para el TFG
# Competencias digitales para el uso de la información
# Pablo Sánchez-Núñez (UC3M) · https://doi.org/10.5281/zenodo.24515144
# Licencia del código: MIT · Libro: https://pablosancheznunez.com/competencias-informacion/
#
# Script con todo el código del capítulo, para ejecutarlo en RStudio o Positron.
# Los ejercicios tienen huecos (______): complétalos y compara con el libro.

# Descarga de los datos del capítulo a la carpeta datos/
dir.create("datos", showWarnings = FALSE)
if (!file.exists("datos/busqueda.csv")) download.file("https://pablosancheznunez.com/competencias-informacion/datos/busqueda.csv", "datos/busqueda.csv", mode = "wb")


# ----------------------------------------------------------------------
# 3. Eliminar duplicados
# ----------------------------------------------------------------------
b <- read.csv("datos/busqueda.csv")
table(b$base)
head(b$doi, 4)

b$doi_n <- sub("^https?://doi.org/", "", tolower(b$doi))
sum(duplicated(b$doi_n))       # registros repetidos
u <- b[!duplicated(b$doi_n), ] # un registro por documento
nrow(u)

veces <- table(b$doi_n)
table(b$base[b$doi_n %in% names(veces)[veces == 1]])


# ----------------------------------------------------------------------
# Ejercicio A.1
# ----------------------------------------------------------------------
# EJERCICIO: completa los huecos ______
sum(duplicated(b$______))


# ----------------------------------------------------------------------
# 4. Cribar con criterios explícitos
# ----------------------------------------------------------------------
table(u$cribado)
table(u$texto_completo[u$cribado == "incluido"])
table(u$motivo_exclusion[u$texto_completo == "excluido"])


# ----------------------------------------------------------------------
# Ejercicio A.2
# ----------------------------------------------------------------------
# EJERCICIO: completa los huecos ______
round(100 * mean(u$cribado == "______"))
