# Ampliación F. Tu identidad digital como investigador o investigadora
# Competencias digitales para el uso de la información
# Pablo Sánchez-Núñez (UC3M) · https://doi.org/10.5281/zenodo.24515144
# Licencia del código: MIT · Libro: https://pablosancheznunez.com/competencias-informacion/
#
# Script con todo el código del capítulo, para ejecutarlo en RStudio o Positron.
# Los ejercicios tienen huecos (______): complétalos y compara con el libro.


# ----------------------------------------------------------------------
# 5. Indicadores de tu perfil
# ----------------------------------------------------------------------
citas <- c(25, 12, 9, 6, 4, 3, 1, 0)
orden <- sort(citas, decreasing = TRUE)
sum(orden >= seq_along(orden))     # índice h


# ----------------------------------------------------------------------
# Ejercicio F.1
# ----------------------------------------------------------------------
# EJERCICIO: completa los huecos ______
orden <- sort(c(10, 8, 5, 4, 3), decreasing = TRUE)
sum(orden ______ seq_along(orden))
