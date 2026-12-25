# Ampliación E. Elegir revista y evitar las revistas depredadoras
# Competencias digitales para el uso de la información
# Pablo Sánchez-Núñez (UC3M) · https://doi.org/10.5281/zenodo.24515144
# Licencia del código: MIT · Libro: https://pablosancheznunez.com/competencias-informacion/
#
# Script con todo el código del capítulo, para ejecutarlo en RStudio o Positron.
# Los ejercicios tienen huecos (______): complétalos y compara con el libro.

# Descarga de los datos del capítulo a la carpeta datos/
dir.create("datos", showWarnings = FALSE)
if (!file.exists("datos/revistas.csv")) download.file("https://pablosancheznunez.com/competencias-informacion/datos/revistas.csv", "datos/revistas.csv", mode = "wb")


# ----------------------------------------------------------------------
# Señales de alarma
# ----------------------------------------------------------------------
rev <- read.csv("datos/revistas.csv")
rev
rev$nombre[rev$dias_hasta_aceptacion < 14]


# ----------------------------------------------------------------------
# Ejercicio E.1
# ----------------------------------------------------------------------
# (preparación del ejercicio)
rev <- read.csv("datos/revistas.csv")

# EJERCICIO: completa los huecos ______
sum(rev$doaj == "si" & rev$apc_eur == ______)
