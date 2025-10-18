"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SecurityAlert {
  id: string;
  timestamp: string;
  severity: "critical" | "high" | "medium" | "low";
  type: string;
  description: string;
  source: string;
}

interface Connection {
  id: string;
  protocol: string;
  localPort: number;
  remoteIP: string;
  remotePort: number;
  status: string;
  bytes: number;
}

interface NetworkStat {
  timestamp: number;
  inbound: number;
  outbound: number;
}

interface SystemMetrics {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
}

export default function Home() {
  const [alerts, setAlerts] = useState<SecurityAlert[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [networkStats, setNetworkStats] = useState<NetworkStat[]>([]);
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    cpu: 0,
    memory: 0,
    disk: 0,
    network: 0,
  });
  const [isMonitoring, setIsMonitoring] = useState(true);

  // Simulate real-time network monitoring
  useEffect(() => {
    if (!isMonitoring) return;

    // Generate initial data
    generateInitialData();

    // Update network stats every second
    const networkInterval = setInterval(() => {
      setNetworkStats((prev) => {
        const newStat: NetworkStat = {
          timestamp: Date.now(),
          inbound: Math.random() * 100,
          outbound: Math.random() * 80,
        };
        return [...prev.slice(-59), newStat]; // Keep last 60 seconds
      });
    }, 1000);

    // Update system metrics every 2 seconds
    const metricsInterval = setInterval(() => {
      setSystemMetrics({
        cpu: Math.random() * 100,
        memory: 60 + Math.random() * 30,
        disk: 45 + Math.random() * 10,
        network: Math.random() * 100,
      });
    }, 2000);

    // Generate random alerts
    const alertInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        generateAlert();
      }
    }, 5000);

    // Update connections
    const connectionInterval = setInterval(() => {
      updateConnections();
    }, 3000);

    return () => {
      clearInterval(networkInterval);
      clearInterval(metricsInterval);
      clearInterval(alertInterval);
      clearInterval(connectionInterval);
    };
  }, [isMonitoring]);

  const generateInitialData = () => {
    // Generate initial network stats
    const initialStats: NetworkStat[] = [];
    for (let i = 60; i > 0; i--) {
      initialStats.push({
        timestamp: Date.now() - i * 1000,
        inbound: Math.random() * 100,
        outbound: Math.random() * 80,
      });
    }
    setNetworkStats(initialStats);

    // Generate initial connections
    const initialConnections: Connection[] = Array.from({ length: 8 }, (_, i) => ({
      id: `conn-${i}`,
      protocol: ["TCP", "UDP", "HTTPS", "SSH"][Math.floor(Math.random() * 4)],
      localPort: 3000 + Math.floor(Math.random() * 5000),
      remoteIP: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      remotePort: [80, 443, 22, 3389, 8080][Math.floor(Math.random() * 5)],
      status: ["ESTABLISHED", "LISTENING", "TIME_WAIT"][Math.floor(Math.random() * 3)],
      bytes: Math.floor(Math.random() * 1000000),
    }));
    setConnections(initialConnections);
  };

  const generateAlert = () => {
    const severities: ("critical" | "high" | "medium" | "low")[] = ["critical", "high", "medium", "low"];
    const types = [
      "Port Scan Detected",
      "Suspicious Traffic",
      "Failed Login Attempt",
      "Unusual Outbound Connection",
      "DDoS Pattern Detected",
      "Malware Signature Match",
      "Brute Force Attack",
      "SQL Injection Attempt",
    ];

    const severity = severities[Math.floor(Math.random() * severities.length)];
    const type = types[Math.floor(Math.random() * types.length)];

    const newAlert: SecurityAlert = {
      id: `alert-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      severity,
      type,
      description: `${type} from ${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      source: `192.168.1.${Math.floor(Math.random() * 255)}`,
    };

    setAlerts((prev) => [newAlert, ...prev.slice(0, 49)]);
  };

  const updateConnections = () => {
    setConnections((prev) => {
      const updated = [...prev];
      if (Math.random() > 0.5 && updated.length < 15) {
        // Add new connection
        updated.push({
          id: `conn-${Date.now()}`,
          protocol: ["TCP", "UDP", "HTTPS", "SSH"][Math.floor(Math.random() * 4)],
          localPort: 3000 + Math.floor(Math.random() * 5000),
          remoteIP: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
          remotePort: [80, 443, 22, 3389, 8080][Math.floor(Math.random() * 5)],
          status: ["ESTABLISHED", "LISTENING", "TIME_WAIT"][Math.floor(Math.random() * 3)],
          bytes: Math.floor(Math.random() * 1000000),
        });
      } else if (updated.length > 3) {
        // Remove random connection
        updated.splice(Math.floor(Math.random() * updated.length), 1);
      }
      return updated;
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500 hover:bg-red-600";
      case "high":
        return "bg-orange-500 hover:bg-orange-600";
      case "medium":
        return "bg-yellow-500 hover:bg-yellow-600";
      case "low":
        return "bg-blue-500 hover:bg-blue-600";
      default:
        return "bg-gray-500";
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-lg">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Network Security Monitor
              </h1>
              <p className="text-sm text-slate-400 mt-1 flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                Real-time Intelligence Gathering System
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge
                variant={isMonitoring ? "default" : "secondary"}
                className={`${isMonitoring ? "bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg shadow-green-500/50" : "bg-slate-700"} px-4 py-2`}
              >
                <div className={`mr-2 h-2 w-2 rounded-full bg-white ${isMonitoring ? "animate-pulse" : ""}`} />
                <span className="font-bold">{isMonitoring ? "MONITORING" : "PAUSED"}</span>
              </Badge>
              <button
                onClick={() => setIsMonitoring(!isMonitoring)}
                className="px-5 py-2 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 rounded-lg text-sm font-medium transition-all duration-200 border border-slate-700 hover:border-slate-600 shadow-lg"
              >
                {isMonitoring ? "Pause" : "Resume"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-400">CPU Usage</CardDescription>
              <CardTitle className="text-3xl text-slate-100">{systemMetrics.cpu.toFixed(1)}%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={systemMetrics.cpu} className="h-2" />
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-400">Memory</CardDescription>
              <CardTitle className="text-3xl text-slate-100">{systemMetrics.memory.toFixed(1)}%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={systemMetrics.memory} className="h-2" />
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-400">Disk Usage</CardDescription>
              <CardTitle className="text-3xl text-slate-100">{systemMetrics.disk.toFixed(1)}%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={systemMetrics.disk} className="h-2" />
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-400">Network Load</CardDescription>
              <CardTitle className="text-3xl text-slate-100">{systemMetrics.network.toFixed(1)}%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={systemMetrics.network} className="h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Network Traffic Graph */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-100">Network Traffic</CardTitle>
            <CardDescription className="text-slate-400">Real-time bandwidth monitoring (Mbps)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 relative">
              <svg className="w-full h-full">
                <defs>
                  <linearGradient id="inboundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgb(34, 197, 94)" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="rgb(34, 197, 94)" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="outboundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Grid lines */}
                {[0, 25, 50, 75, 100].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={`${100 - y}%`}
                    x2="100%"
                    y2={`${100 - y}%`}
                    stroke="rgb(51, 65, 85)"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                ))}

                {/* Inbound traffic area */}
                <polygon
                  fill="url(#inboundGradient)"
                  points={`0,100 ${networkStats
                    .map((stat, i) => {
                      const x = (i / (networkStats.length - 1)) * 100;
                      const y = 100 - stat.inbound;
                      return `${x},${y}`;
                    })
                    .join(" ")} 100,100`}
                />

                {/* Inbound traffic line */}
                <polyline
                  fill="none"
                  stroke="rgb(34, 197, 94)"
                  strokeWidth="3"
                  filter="url(#glow)"
                  points={networkStats
                    .map((stat, i) => {
                      const x = (i / (networkStats.length - 1)) * 100;
                      const y = 100 - stat.inbound;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                />

                {/* Outbound traffic area */}
                <polygon
                  fill="url(#outboundGradient)"
                  points={`0,100 ${networkStats
                    .map((stat, i) => {
                      const x = (i / (networkStats.length - 1)) * 100;
                      const y = 100 - stat.outbound;
                      return `${x},${y}`;
                    })
                    .join(" ")} 100,100`}
                />

                {/* Outbound traffic line */}
                <polyline
                  fill="none"
                  stroke="rgb(59, 130, 246)"
                  strokeWidth="3"
                  filter="url(#glow)"
                  points={networkStats
                    .map((stat, i) => {
                      const x = (i / (networkStats.length - 1)) * 100;
                      const y = 100 - stat.outbound;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                />
              </svg>
              <div className="absolute top-2 right-2 flex gap-4 text-xs backdrop-blur-sm bg-slate-900/50 px-3 py-2 rounded-lg border border-slate-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full shadow-lg shadow-green-500/50" />
                  <span className="text-slate-300 font-medium">Inbound</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" />
                  <span className="text-slate-300 font-medium">Outbound</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for detailed views */}
        <Tabs defaultValue="alerts" className="w-full">
          <TabsList className="bg-slate-900/50 border border-slate-800">
            <TabsTrigger value="alerts" className="data-[state=active]:bg-slate-800">
              Security Alerts ({alerts.length})
            </TabsTrigger>
            <TabsTrigger value="connections" className="data-[state=active]:bg-slate-800">
              Active Connections ({connections.length})
            </TabsTrigger>
            <TabsTrigger value="threats" className="data-[state=active]:bg-slate-800">
              Threat Intelligence
            </TabsTrigger>
          </TabsList>

          <TabsContent value="alerts" className="mt-4">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-slate-100">Security Alerts</CardTitle>
                <CardDescription className="text-slate-400">Real-time security event monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {alerts.length === 0 ? (
                      <p className="text-center text-slate-500 py-8">No alerts detected</p>
                    ) : (
                      alerts.map((alert) => (
                        <Alert key={alert.id} className="bg-slate-800/50 border-slate-700">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={getSeverityColor(alert.severity)}>
                                  {alert.severity.toUpperCase()}
                                </Badge>
                                <span className="text-xs text-slate-500">{alert.timestamp}</span>
                              </div>
                              <AlertDescription className="text-slate-300">
                                <strong>{alert.type}</strong> - {alert.description}
                              </AlertDescription>
                              <p className="text-xs text-slate-500 mt-1">Source: {alert.source}</p>
                            </div>
                          </div>
                        </Alert>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="connections" className="mt-4">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-slate-100">Active Network Connections</CardTitle>
                <CardDescription className="text-slate-400">Live connection monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-800 hover:bg-slate-800/50">
                        <TableHead className="text-slate-400">Protocol</TableHead>
                        <TableHead className="text-slate-400">Local Port</TableHead>
                        <TableHead className="text-slate-400">Remote IP</TableHead>
                        <TableHead className="text-slate-400">Remote Port</TableHead>
                        <TableHead className="text-slate-400">Status</TableHead>
                        <TableHead className="text-slate-400">Data</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {connections.map((conn) => (
                        <TableRow key={conn.id} className="border-slate-800 hover:bg-slate-800/50">
                          <TableCell className="font-medium text-slate-300">
                            <Badge variant="outline" className="border-slate-600">
                              {conn.protocol}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-slate-400">{conn.localPort}</TableCell>
                          <TableCell className="text-slate-300 font-mono text-sm">{conn.remoteIP}</TableCell>
                          <TableCell className="text-slate-400">{conn.remotePort}</TableCell>
                          <TableCell>
                            <Badge
                              variant={conn.status === "ESTABLISHED" ? "default" : "secondary"}
                              className={
                                conn.status === "ESTABLISHED"
                                  ? "bg-green-500/20 text-green-400 border-green-500/30"
                                  : ""
                              }
                            >
                              {conn.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-slate-400">{formatBytes(conn.bytes)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="threats" className="mt-4">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-slate-100">Threat Intelligence Feed</CardTitle>
                <CardDescription className="text-slate-400">Known threats and vulnerabilities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <div className="text-2xl font-bold text-red-400">{Math.floor(Math.random() * 50)}</div>
                      <div className="text-sm text-slate-400">Critical Threats</div>
                    </div>
                    <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                      <div className="text-2xl font-bold text-orange-400">{Math.floor(Math.random() * 100)}</div>
                      <div className="text-sm text-slate-400">High Priority</div>
                    </div>
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-400">{Math.floor(Math.random() * 200)}</div>
                      <div className="text-sm text-slate-400">Medium Priority</div>
                    </div>
                  </div>

                  <ScrollArea className="h-64">
                    <div className="space-y-2">
                      {[
                        { name: "CVE-2024-1234", severity: "critical", description: "Remote Code Execution vulnerability" },
                        { name: "CVE-2024-5678", severity: "high", description: "SQL Injection in web application" },
                        { name: "Malicious IP Detected", severity: "high", description: "Known botnet C&C server activity" },
                        { name: "CVE-2024-9012", severity: "medium", description: "Cross-Site Scripting vulnerability" },
                        { name: "Port Scan Activity", severity: "medium", description: "Multiple ports scanned from external IP" },
                      ].map((threat, i) => (
                        <div key={i} className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={getSeverityColor(threat.severity)}>
                                  {threat.severity.toUpperCase()}
                                </Badge>
                                <span className="font-medium text-slate-200">{threat.name}</span>
                              </div>
                              <p className="text-sm text-slate-400">{threat.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
