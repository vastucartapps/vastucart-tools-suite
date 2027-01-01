/** A field no person sees or reaches. Programs that fill in every field give themselves away. */
export function FormTrap() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' }}>
      <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
export const trapValue = (form: HTMLFormElement) => String(new FormData(form).get('website') ?? '');
