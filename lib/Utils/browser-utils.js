import { platform, release } from 'os';
import { proto } from '../../WAProto/index.js';
const BROWSER_MAP = {
    safari: 'Safari',
    chrome: 'Chrome',
    edge: 'Edge',
    firefox: 'Firefox',
    opera: 'Opera',
    brave: 'Brave',
    samsung: 'Samsung Internet'
};
const getBrowserN = browser => BROWSER_MAP[String(browser).toLowerCase()] || browser;
const PLATFORM_MAP = {
    aix: 'AIX',
    darwin: 'Mac OS',
    win32: 'Windows',
    android: 'Android',
    freebsd: 'FreeBSD',
    openbsd: 'OpenBSD',
    sunos: 'Solaris',
    linux: undefined,
    haiku: undefined,
    cygwin: undefined,
    netbsd: undefined
};
export const Browsers = {
    ubuntu: browser => ['Ubuntu', getBrowserN(browser), '22.04.4'],
    macOS: browser => ['Mac OS', getBrowserN(browser), '14.4.1'],
    baileys: browser => ['Baileys', getBrowserN(browser), '6.5.0'],
    // Match PouCode's companion identity for phone-number pairing.
    poucode: browser => ['PouCode', getBrowserN(browser), '1.0.0'],
    windows: browser => ['Windows', getBrowserN(browser), '10.0.22631'],
    android: browser => [getBrowserN(browser), 'Android', ''],
    /** The appropriate browser based on your OS & release */
    appropriate: browser => [PLATFORM_MAP[platform()] || 'Ubuntu', getBrowserN(browser), release()]
};
export const getPlatformId = (browser) => {
    const platformType = proto.DeviceProps.PlatformType[browser.toUpperCase()];
    return platformType ? platformType.toString() : '1'; //chrome
};
//# sourceMappingURL=browser-utils.js.map