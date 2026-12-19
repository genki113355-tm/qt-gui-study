cmake_minimum_required(VERSION 3.20)
project(Ch02_QmlLayout VERSION 1.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

find_package(Qt6 6.4 REQUIRED COMPONENTS Quick)
qt_standard_project_setup()

qt_add_executable(Ch02_QmlLayout main.cpp)

qt_add_qml_module(Ch02_QmlLayout
    URI Ch02_QmlLayout
    VERSION 1.0
    RESOURCE_PREFIX /qt/qml
    QML_FILES Main.qml
)

target_link_libraries(Ch02_QmlLayout PRIVATE Qt6::Quick)
