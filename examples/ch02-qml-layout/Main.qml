import QtQuick
import QtQuick.Layouts

Window {
    width: 1024
    height: 768
    visible: true
    title: qsTr("Ch02: 産業用ダッシュボード HMI レイアウト")
    color: "#0f172a"

    RowLayout {
        anchors.fill: parent
        spacing: 0

        Rectangle {
            Layout.preferredWidth: 250
            Layout.fillHeight: true
            color: "#1e293b"

            Text {
                anchors.centerIn: parent
                text: "SYSTEM MENU"
                color: "#94a3b8"
                font.bold: true
            }
        }

        Rectangle {
            Layout.fillWidth: true
            Layout.fillHeight: true
            color: "transparent"

            GridLayout {
                anchors.fill: parent
                anchors.margins: 20
                columns: 2
                rowSpacing: 20
                columnSpacing: 20

                Rectangle {
                    Layout.fillWidth: true
                    Layout.fillHeight: true
                    color: "#334155"
                    radius: 10
                    Text { anchors.centerIn: parent; text: "RADAR CHART"; color: "white" }
                }
                Rectangle {
                    Layout.fillWidth: true
                    Layout.fillHeight: true
                    color: "#334155"
                    radius: 10
                    Text { anchors.centerIn: parent; text: "MAIN THRUST"; color: "white" }
                }
            }
        }
    }
}
