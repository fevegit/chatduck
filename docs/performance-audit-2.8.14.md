# Performance sample: 2.8.14

## Windows Agent

This is a short idle snapshot captured on 2027-01-01 from the installed ChatDuck Windows Agent 2.8.14 on the maintainer's Windows computer. No player or ChatGPT dictation session was started for the measurement.

| Metric | Observed value |
| --- | ---: |
| Process CPU average over 14 seconds | 0.000% |
| Resident working set average | 51.9 MiB |
| Private memory average | 35.4 MiB |
| Active per-process 3D/compute GPU engine counters | 0 present |

Method: sampled the running Agent process 15 times at one-second intervals. CPU is the change in cumulative process CPU time divided by the 14-second interval and the 20 logical processors reported by Windows. Resident and private memory are arithmetic means of the 15 `Get-Process` samples. The GPU Engine performance-counter set had no active 3D or compute instance for the Agent process when enumerated.

These figures describe one idle process on one computer. They do not measure media-control work, GPU memory, or expected resource use on other hardware.

## Browser userscript

No per-userscript CPU, resident memory, private memory, or GPU figure is reported. The available Windows counters account for shared browser processes and cannot attribute that activity to ChatDuck alone. A synthetic page or browser-process total would not be a verified measurement of the userscript.
