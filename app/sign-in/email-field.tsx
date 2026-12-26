import { users } from "@/workos-emulate.config.json";

const name = "email";

export function EmailField() {
  return (
    <label>
      Email
      <input
        name={name}
        type="email"
        autoComplete="email"
        defaultValue={users[0]?.email}
        required
      />
    </label>
  );
}

export function getEmail(form: FormData) {
  return String(form.get(name));
}
