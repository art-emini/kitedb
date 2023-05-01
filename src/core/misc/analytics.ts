import osu from 'node-os-utils';
import dirSize from '../../utils/dirSize';

export default class Analytics {
  constructor(public root: string) {}

  public async cpuUsage(): Promise<number> {
    return await osu.cpu.usage();
  }

  public async cpuCount(): Promise<number> {
    return osu.cpu.count();
  }

  public async memTotal(): Promise<number> {
    return osu.mem.totalMem();
  }

  public async memUsage(): Promise<number> {
    return (await osu.mem.used()).usedMemMb;
  }

  public async memFree() {
    return (await osu.mem.free()).freeMemMb;
  }

  public async netstat(): Promise<string | osu.NetStatMetrics> {
    return osu.netstat.inOut();
  }

  public async os(): Promise<string> {
    return osu.os.oos()();
  }

  public async uptime(): Promise<number> {
    return osu.os.uptime();
  }

  public async rootSize(): Promise<number> {
    return await dirSize(this.root);
  }
}
