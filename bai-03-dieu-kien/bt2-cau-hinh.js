let env = "staging";
const configRetries = 0;
let timeout;
let retries = configRetries ?? 2;

switch (env) {
  case "dev":
    timeout = 60000;
    console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
    break;
  case "staging":
    timeout = 30000;
    console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
    break;
  case "prod":
    timeout = 15000;
    console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
    break;
  default:
    console.log("Môi trường không hợp lệ");
}
