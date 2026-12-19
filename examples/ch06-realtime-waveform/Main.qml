import QtQuick
import QtQuick.Layouts
import Ch06_WaveformPlot 1.0

Window {
    width: 800
    height: 420
    visible: true
    title: "Ch06: 60fps Realtime Waveform (RingBuffer)"
    color: "#070b14"

    WaveformItem {
        id: waveform
        anchors.fill: parent
        anchors.margins: 16
        lineColor: "#22d3ee"
    }

    Timer {
        interval: 16
        running: true
        repeat: true
        onTriggered: {
            let t = Date.now() / 150.0;
            waveform.addDataPoint(Math.sin(t) * 0.75 + (Math.random() - 0.5) * 0.15);
            waveform.update();
        }
    }
}
