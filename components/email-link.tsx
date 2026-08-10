const protectedEmailLink =
  '<!--email_off--><a href="mailto:support@tailtalk.app">support@tailtalk.app</a><!--/email_off-->';

export function EmailLink() {
  return <span dangerouslySetInnerHTML={{ __html: protectedEmailLink }} />;
}
