import { Strategy } from 'passport-jwt';
export declare const jwtSecret: string;
interface JwtPayload {
    sub: string;
    email: string;
    tenantId: string;
}
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    constructor();
    validate(payload: JwtPayload): Promise<{
        userId: string;
        email: string;
        tenantId: string;
    }>;
}
export {};
