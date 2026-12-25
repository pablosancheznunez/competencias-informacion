# Ampliación D. Derechos de autor y licencias en el trabajo académico
# Competencias digitales para el uso de la información
# Pablo Sánchez-Núñez (UC3M) · https://doi.org/10.5281/zenodo.24515144
# Licencia del código: MIT · Libro: https://pablosancheznunez.com/competencias-informacion/
#
# Script con todo el código del capítulo, para ejecutarlo en RStudio o Positron.
# Los ejercicios tienen huecos (______): complétalos y compara con el libro.

# Descarga de los datos del capítulo a la carpeta datos/
dir.create("datos", showWarnings = FALSE)
if (!file.exists("datos/imagenes.csv")) download.file("https://pablosancheznunez.com/competencias-informacion/datos/imagenes.csv", "datos/imagenes.csv", mode = "wb")


# ----------------------------------------------------------------------
# 3. Las licencias Creative Commons
# ----------------------------------------------------------------------
im <- read.csv("datos/imagenes.csv")
im
permite <- !grepl("NC|ND", im$licencia) & im$licencia != "Todos los derechos reservados"
im$titulo[permite]


# ----------------------------------------------------------------------
# Ejercicio D.1
# ----------------------------------------------------------------------
# (preparación del ejercicio)
im <- read.csv("datos/imagenes.csv")

# EJERCICIO: completa los huecos ______
sum(im$licencia ______ "Todos los derechos reservados")
