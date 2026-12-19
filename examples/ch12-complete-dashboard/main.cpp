#include <QGuiApplication>
#include <QQmlApplicationEngine>
#include <QQmlContext>
#include <QThread>
#include "WaveformItem.h"
#include "UdpReceiver.h"

using namespace Qt::StringLiterals;

int main(int argc, char *argv[]) {
    QGuiApplication app(argc, argv);

    // UDP受信用ワーカースレッドの構築
    QThread netThread;
    auto *udpReceiver = new UdpReceiver(9000);
    udpReceiver->moveToThread(&netThread);

    QObject::connect(&netThread, &QThread::started, udpReceiver, &UdpReceiver::startListening);
    QObject::connect(&netThread, &QThread::finished, udpReceiver, &UdpReceiver::deleteLater);

    int ret = 0;
    {
        QQmlApplicationEngine engine;
        engine.rootContext()->setContextProperty("udpReceiver", udpReceiver);
        netThread.start();

        const QUrl url(u"qrc:/qt/qml/TelemetryDashboard/DashboardMain.qml"_s);
        QObject::connect(&engine, &QQmlApplicationEngine::objectCreationFailed,
            &app, []() { QCoreApplication::exit(-1); },
            Qt::QueuedConnection);
        engine.load(url);

        ret = app.exec();
    }

    netThread.quit();
    netThread.wait();

    return ret;
}
