const YJS_WEBSOCKET: string = import.meta.env.VITE_YJS_WEBSOCKET;

export const websocketEndpoint = {
	page: YJS_WEBSOCKET.concat("/page/"),
	workspace: YJS_WEBSOCKET.concat("/workspace/"),
};
