const siteUrl = "https://williamabreu.net"
const description = "William Abreu is a Senior Software Engineer and Tech Lead specializing in software architecture, cloud infrastructure, technology strategy, team mentorship, and engineering leadership."

export function Head() {
  return (
    <>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={description} />
      <meta name="theme-color" content="#20232a" />
      <link rel="canonical" href={siteUrl} />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;700&family=Source+Sans+3:wght@400;600&display=swap"
        rel="stylesheet"
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content="William Abreu | Senior Software Engineer" />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}/favicon.png`} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content="William Abreu | Senior Software Engineer" />
      <meta name="twitter:description" content={description} />
      <title>William Abreu | Senior Software Engineer</title>
    </>
  )
}
