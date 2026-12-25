import {
  GenericServerException,
  UnprocessableEntityException,
} from "@workos-inc/node";
import { logRefusal } from "@/app/sign-in-log";

export function getRefusalOrRethrow(error: unknown) {
  if (
    (error instanceof GenericServerException && error.status < 500) ||
    error instanceof UnprocessableEntityException
  ) {
    logRefusal(error.code ?? error.name);
    return error.message;
  }

  throw error;
}
