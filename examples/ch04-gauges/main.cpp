#include <QGuiApplication>
#include <QQmlApplicationEngine>
#include <QQmlContext>
#include "SystemMonitor.h"

int main(int argc, char *argv[])
{
    QGuiApplication app(argc, argv);

    SystemMonitor monitor;
    QQmlApplicationEngine engine;

    // WHY: C++インスタンスを先に構築し、engine破棄後に解放される順序で寿命安全を確保します
    engine.rootContext()->setContextProperty("sysMonitor", &monitor);

    engine.load(QUrl(QStringLiteral("qrc:/qt/qml/Ch04_Gauges/Main.qml")));
    if (engine.rootObjects().isEmpty())
        return -1;

    return app.exec();
}
