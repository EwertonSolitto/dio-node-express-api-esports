import { StatusCode } from "../utils/status-code"

export type HttpResponse<D> = {
  statusCode: StatusCode,
  data: D
}