/** Aviso de não afiliação e link para as licenças (gerado por licencas.ts). */
export const licensesUrl = `${import.meta.env.BASE_URL}licencas.txt`

export const LicensesLink = () => (
  <a href={licensesUrl} target="_blank" rel="noreferrer">
    Licenças
  </a>
)
