gdjs.InicioCode = {};
gdjs.InicioCode.localVariables = [];
gdjs.InicioCode.idToCallbackMap = new Map();


gdjs.InicioCode.eventsList0 = function(runtimeScene) {

};

gdjs.InicioCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.InicioCode.eventsList0(runtimeScene);


return;

}

gdjs['InicioCode'] = gdjs.InicioCode;
