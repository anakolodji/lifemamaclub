/**
 * An empty field hidden from people and assistive technology. Spam bots tend to fill every
 * input, and the server actions quietly drop submissions where this one has a value.
 */
export function HoneypotField({ name }: { name: string }) {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label>
        Não preencha este campo
        <input type="text" name={name} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
