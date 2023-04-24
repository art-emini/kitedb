import osu from 'node-os-utils';
import dirSize from '../../utils/dirSize';

export default class Analytics {
  constructor(public root: string) {}

  public async cpuUsage() {
    return await osu.cpu.usage();
  }

  public async cpuCount() {
    return osu.cpu.count();
  }

  public async memUsage() {
    return osu.mem.used();
  }

  public async memFree() {
    return osu.mem.free();
  }

  public async netstat() {
    return osu.netstat.inOut();
  }

  public async os() {
    return osu.os.oos();
  }

  public async uptime() {
    return osu.os.uptime();
  }

  public async rootSize() {
    return await dirSize(this.root);
  }
}
