declare module "*.css";

declare module "*.vue?url&no-inline" {
  const url: string;
  export default url;
}
