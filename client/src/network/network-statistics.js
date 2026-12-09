import { PacketWriter } from "./packet-writer.js";
import { PacketReader } from "./packet-reader.js";
import { LatencyPacket } from "./protocol.js";

const NetworkStatistics = function(networkManager) {

  /*
   * Class NetworkStatistics
   * Wrapper for net statistics (e.g., bytes recv, sent)
   */

  this.networkManager = networkManager;

  // Statistics
  this.packetsRecv = 0;
  this.packetsSent = 0;
  this.bytesRecv = 0;
  this.bytesSent = 0;
  this.latency = 0;
  this.latencyPing = performance.now();
  this.lastFlushTime = performance.now();

  // Query latency every 5 seconds
  setInterval(this.pingLatency.bind(this), 5000);

}

NetworkStatistics.prototype.recordPacket = function(packet) {

  /*
   * NetworkStatistics.recordPacket
   * Records metrics of a sent/recv packet
   */

  // Writer is sent; reader is recv
  if(packet instanceof PacketWriter) {
    this.packetsSent++;
    this.bytesSent = this.bytesSent + packet.buffer.length;
  } else if(packet instanceof PacketReader) {
    this.packetsRecv++;
    this.bytesRecv = this.bytesRecv + packet.buffer.length;
  }

}

NetworkStatistics.prototype.pingLatency = function() {

  /*
   * NetworkStatistics.pingLatency
   * Pings the game server with a stay-alive message
   */

  // Save the ping timing and write the packet
  this.latencyPing = performance.now();
  this.networkManager.send(new LatencyPacket());

}

NetworkStatistics.prototype.pongLatency = function() {

  /*
   * NetworkStatistics.pongLatency
   * Got a latency packet from the server
   */

  this.latency = performance.now() - this.latencyPing;

}

NetworkStatistics.prototype.flush = function() {

  /*
   * NetworkStatistics.flush
   * Flushes the network statistics
   */

  // Miliseconds since last flush
  let elapsed = (performance.now() - this.lastFlushTime);

  let statistics = new Object({
    "packetsRecv": Math.round((1000 / elapsed) * this.packetsRecv),
    "packetsSent": Math.round((1000 / elapsed) * this.packetsSent),
    "bytesRecv": Math.round((1000 / elapsed) * this.bytesRecv),
    "bytesSent": Math.round((1000 / elapsed) * this.bytesSent),
    "latency": Math.round(this.latency)
  });

  this.packetsRecv = 0;
  this.packetsSent = 0;
  this.bytesRecv = 0;
  this.bytesSent = 0;
  this.lastFlushTime = performance.now();

  return statistics;

}

export { NetworkStatistics };
