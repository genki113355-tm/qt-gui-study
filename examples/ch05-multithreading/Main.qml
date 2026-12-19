import QtQuick
import QtQuick.Controls

Window {
    width: 520
    height: 300
    visible: true
    title: "Ch05: QThread + moveToThread"
    color: "#0f172a"

    property int progressVal: 0
    property string statusMsg: "バックグラウンド処理実行中..."

    Connections {
        target: workerObj
        function onProgressUpdated(percent) { progressVal = percent }
        function onTaskFinished(result) { statusMsg = result }
    }

    Column {
        anchors.centerIn: parent
        spacing: 18

        Text {
            anchors.horizontalCenter: parent.horizontalCenter
            text: statusMsg
            color: "#38bdf8"
            font.pixelSize: 18
            font.bold: true
        }

        ProgressBar {
            anchors.horizontalCenter: parent.horizontalCenter
            width: 340
            from: 0
            to: 100
            value: progressVal
        }

        Text {
            anchors.horizontalCenter: parent.horizontalCenter
            text: progressVal + " %"
            color: "#e2e8f0"
            font.pixelSize: 22
            font.bold: true
        }
    }
}
