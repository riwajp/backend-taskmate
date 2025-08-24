import { User, Task } from "./types";

const rawDb = {
  users: [
    {
      id: "c48f157c-cf36-4aac-a29f-1967aa691556",
      email: "riwajprasai03@gmail.com",
      passwordHash:
        "$2b$10$9jQgRvBy77f9i9Lv1ELycuzWmWzPJw42D2G3f02uKrS2xinHnuh8u",
    },
  ] as User[],
  tasks: [] as Task[],
};

// Helper to log DB on change
const logDb = (target: typeof rawDb) => {
  console.log("DB changed:", JSON.stringify(target, null, 2));
};

// Proxy handler
const handler: ProxyHandler<typeof rawDb> = {
  set(target, prop, value) {
    // Update the property
    Reflect.set(target, prop, value);
    logDb(target);
    return true;
  },
  get(target, prop) {
    const val = Reflect.get(target, prop);
    // Wrap arrays so push/pop also triggers log
    if (Array.isArray(val)) {
      return new Proxy(val, {
        set(arrTarget, arrProp, arrValue) {
          Reflect.set(arrTarget, arrProp, arrValue);
          logDb(target);
          return true;
        },
      });
    }
    return val;
  },
};

// Export proxied DB
export const db = new Proxy(rawDb, handler);
