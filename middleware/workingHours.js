function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ... 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    return next();
  }

  return res.status(403).send(`
    <!DOCTYPE html>
    <html lang="fr">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Indisponible</title>
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body>
        <div class="bg-shape shape-1"></div>
        <div class="bg-shape shape-2"></div>

        <header class="site-header">
          <a class="brand" href="/">Nova Studio</a>
          <nav class="navbar">
            <a href="/">Accueil</a>
            <a href="/services">Nos services</a>
            <a href="/contact">Nous contacter</a>
          </nav>
        </header>

        <main class="container">
          <h1>Application indisponible</h1>
          <p>
            Cette application est accessible uniquement du lundi au vendredi,
            entre 09:00 et 17:00.
          </p>
        </main>
      </body>
    </html>
  `);
}

module.exports = workingHoursMiddleware;
