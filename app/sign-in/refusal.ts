import {
  GenericServerException,
  UnprocessableEntityException,
} from "@workos-inc/node";

export function getRefusalOrRethrow(error: unknown) {
  if (
    (error instanceof GenericServerException && error.status < 500) ||
    error instanceof UnprocessableEntityException
  ) {
    return error.message;
  }

  throw error;
}
