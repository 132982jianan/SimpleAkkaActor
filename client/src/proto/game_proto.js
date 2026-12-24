/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const proto = $root.proto = (() => {

    /**
     * Namespace proto.
     * @exports proto
     * @namespace
     */
    const proto = {};

    proto.ChatSendReq = (function() {

        /**
         * Properties of a ChatSendReq.
         * @memberof proto
         * @interface IChatSendReq
         * @property {proto.ChatChannel|null} [channel] ChatSendReq channel
         * @property {string|null} [content] ChatSendReq content
         */

        /**
         * Constructs a new ChatSendReq.
         * @memberof proto
         * @classdesc Represents a ChatSendReq.
         * @implements IChatSendReq
         * @constructor
         * @param {proto.IChatSendReq=} [properties] Properties to set
         */
        function ChatSendReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatSendReq channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatSendReq
         * @instance
         */
        ChatSendReq.prototype.channel = 0;

        /**
         * ChatSendReq content.
         * @member {string} content
         * @memberof proto.ChatSendReq
         * @instance
         */
        ChatSendReq.prototype.content = "";

        /**
         * Creates a new ChatSendReq instance using the specified properties.
         * @function create
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.IChatSendReq=} [properties] Properties to set
         * @returns {proto.ChatSendReq} ChatSendReq instance
         */
        ChatSendReq.create = function create(properties) {
            return new ChatSendReq(properties);
        };

        /**
         * Encodes the specified ChatSendReq message. Does not implicitly {@link proto.ChatSendReq.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.IChatSendReq} message ChatSendReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            return writer;
        };

        /**
         * Encodes the specified ChatSendReq message, length delimited. Does not implicitly {@link proto.ChatSendReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.IChatSendReq} message ChatSendReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatSendReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatSendReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatSendReq} ChatSendReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatSendReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel = reader.int32();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatSendReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatSendReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatSendReq} ChatSendReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatSendReq message.
         * @function verify
         * @memberof proto.ChatSendReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatSendReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            return null;
        };

        /**
         * Creates a ChatSendReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatSendReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatSendReq} ChatSendReq
         */
        ChatSendReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatSendReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatSendReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatSendReq();
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatWorld":
            case 1:
                message.channel = 1;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            if (object.content != null)
                message.content = String(object.content);
            return message;
        };

        /**
         * Creates a plain object from a ChatSendReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatSendReq
         * @static
         * @param {proto.ChatSendReq} message ChatSendReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatSendReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.channel = options.enums === String ? "ChatUnknown" : 0;
                object.content = "";
            }
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                object.content = message.content;
            return object;
        };

        /**
         * Converts this ChatSendReq to JSON.
         * @function toJSON
         * @memberof proto.ChatSendReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatSendReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatSendReq
         * @function getTypeUrl
         * @memberof proto.ChatSendReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatSendReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatSendReq";
        };

        return ChatSendReq;
    })();

    proto.ChatSendResp = (function() {

        /**
         * Properties of a ChatSendResp.
         * @memberof proto
         * @interface IChatSendResp
         * @property {proto.ErrorCode|null} [code] ChatSendResp code
         */

        /**
         * Constructs a new ChatSendResp.
         * @memberof proto
         * @classdesc Represents a ChatSendResp.
         * @implements IChatSendResp
         * @constructor
         * @param {proto.IChatSendResp=} [properties] Properties to set
         */
        function ChatSendResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatSendResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.ChatSendResp
         * @instance
         */
        ChatSendResp.prototype.code = 0;

        /**
         * Creates a new ChatSendResp instance using the specified properties.
         * @function create
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.IChatSendResp=} [properties] Properties to set
         * @returns {proto.ChatSendResp} ChatSendResp instance
         */
        ChatSendResp.create = function create(properties) {
            return new ChatSendResp(properties);
        };

        /**
         * Encodes the specified ChatSendResp message. Does not implicitly {@link proto.ChatSendResp.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.IChatSendResp} message ChatSendResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified ChatSendResp message, length delimited. Does not implicitly {@link proto.ChatSendResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.IChatSendResp} message ChatSendResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatSendResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatSendResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatSendResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatSendResp} ChatSendResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatSendResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatSendResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatSendResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatSendResp} ChatSendResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatSendResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatSendResp message.
         * @function verify
         * @memberof proto.ChatSendResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatSendResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            return null;
        };

        /**
         * Creates a ChatSendResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatSendResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatSendResp} ChatSendResp
         */
        ChatSendResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatSendResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatSendResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatSendResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatSendResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatSendResp
         * @static
         * @param {proto.ChatSendResp} message ChatSendResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatSendResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this ChatSendResp to JSON.
         * @function toJSON
         * @memberof proto.ChatSendResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatSendResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatSendResp
         * @function getTypeUrl
         * @memberof proto.ChatSendResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatSendResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatSendResp";
        };

        return ChatSendResp;
    })();

    proto.ChatHistoryReq = (function() {

        /**
         * Properties of a ChatHistoryReq.
         * @memberof proto
         * @interface IChatHistoryReq
         * @property {proto.ChatChannel|null} [channel] ChatHistoryReq channel
         */

        /**
         * Constructs a new ChatHistoryReq.
         * @memberof proto
         * @classdesc Represents a ChatHistoryReq.
         * @implements IChatHistoryReq
         * @constructor
         * @param {proto.IChatHistoryReq=} [properties] Properties to set
         */
        function ChatHistoryReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatHistoryReq channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatHistoryReq
         * @instance
         */
        ChatHistoryReq.prototype.channel = 0;

        /**
         * Creates a new ChatHistoryReq instance using the specified properties.
         * @function create
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.IChatHistoryReq=} [properties] Properties to set
         * @returns {proto.ChatHistoryReq} ChatHistoryReq instance
         */
        ChatHistoryReq.create = function create(properties) {
            return new ChatHistoryReq(properties);
        };

        /**
         * Encodes the specified ChatHistoryReq message. Does not implicitly {@link proto.ChatHistoryReq.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.IChatHistoryReq} message ChatHistoryReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel);
            return writer;
        };

        /**
         * Encodes the specified ChatHistoryReq message, length delimited. Does not implicitly {@link proto.ChatHistoryReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.IChatHistoryReq} message ChatHistoryReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatHistoryReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatHistoryReq} ChatHistoryReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatHistoryReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatHistoryReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatHistoryReq} ChatHistoryReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatHistoryReq message.
         * @function verify
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatHistoryReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            return null;
        };

        /**
         * Creates a ChatHistoryReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatHistoryReq} ChatHistoryReq
         */
        ChatHistoryReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatHistoryReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatHistoryReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatHistoryReq();
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatWorld":
            case 1:
                message.channel = 1;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatHistoryReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {proto.ChatHistoryReq} message ChatHistoryReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatHistoryReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.channel = options.enums === String ? "ChatUnknown" : 0;
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            return object;
        };

        /**
         * Converts this ChatHistoryReq to JSON.
         * @function toJSON
         * @memberof proto.ChatHistoryReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatHistoryReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatHistoryReq
         * @function getTypeUrl
         * @memberof proto.ChatHistoryReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatHistoryReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatHistoryReq";
        };

        return ChatHistoryReq;
    })();

    proto.ChatHistoryResp = (function() {

        /**
         * Properties of a ChatHistoryResp.
         * @memberof proto
         * @interface IChatHistoryResp
         * @property {proto.ErrorCode|null} [code] ChatHistoryResp code
         * @property {proto.ChatChannel|null} [channel] ChatHistoryResp channel
         * @property {Array.<proto.IChatMessage>|null} [messages] ChatHistoryResp messages
         */

        /**
         * Constructs a new ChatHistoryResp.
         * @memberof proto
         * @classdesc Represents a ChatHistoryResp.
         * @implements IChatHistoryResp
         * @constructor
         * @param {proto.IChatHistoryResp=} [properties] Properties to set
         */
        function ChatHistoryResp(properties) {
            this.messages = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatHistoryResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.ChatHistoryResp
         * @instance
         */
        ChatHistoryResp.prototype.code = 0;

        /**
         * ChatHistoryResp channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatHistoryResp
         * @instance
         */
        ChatHistoryResp.prototype.channel = 0;

        /**
         * ChatHistoryResp messages.
         * @member {Array.<proto.IChatMessage>} messages
         * @memberof proto.ChatHistoryResp
         * @instance
         */
        ChatHistoryResp.prototype.messages = $util.emptyArray;

        /**
         * Creates a new ChatHistoryResp instance using the specified properties.
         * @function create
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.IChatHistoryResp=} [properties] Properties to set
         * @returns {proto.ChatHistoryResp} ChatHistoryResp instance
         */
        ChatHistoryResp.create = function create(properties) {
            return new ChatHistoryResp(properties);
        };

        /**
         * Encodes the specified ChatHistoryResp message. Does not implicitly {@link proto.ChatHistoryResp.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.IChatHistoryResp} message ChatHistoryResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.channel);
            if (message.messages != null && message.messages.length)
                for (let i = 0; i < message.messages.length; ++i)
                    $root.proto.ChatMessage.encode(message.messages[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ChatHistoryResp message, length delimited. Does not implicitly {@link proto.ChatHistoryResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.IChatHistoryResp} message ChatHistoryResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatHistoryResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatHistoryResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatHistoryResp} ChatHistoryResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatHistoryResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.channel = reader.int32();
                        break;
                    }
                case 3: {
                        if (!(message.messages && message.messages.length))
                            message.messages = [];
                        message.messages.push($root.proto.ChatMessage.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatHistoryResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatHistoryResp} ChatHistoryResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatHistoryResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatHistoryResp message.
         * @function verify
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatHistoryResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.messages != null && Object.hasOwnProperty.call(message, "messages")) {
                if (!Array.isArray(message.messages))
                    return "messages: array expected";
                for (let i = 0; i < message.messages.length; ++i) {
                    let error = $root.proto.ChatMessage.verify(message.messages[i], long + 1);
                    if (error)
                        return "messages." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ChatHistoryResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatHistoryResp} ChatHistoryResp
         */
        ChatHistoryResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatHistoryResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatHistoryResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatHistoryResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatWorld":
            case 1:
                message.channel = 1;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            if (object.messages) {
                if (!Array.isArray(object.messages))
                    throw TypeError(".proto.ChatHistoryResp.messages: array expected");
                message.messages = [];
                for (let i = 0; i < object.messages.length; ++i) {
                    if (!$util.isObject(object.messages[i]))
                        throw TypeError(".proto.ChatHistoryResp.messages: object expected");
                    message.messages[i] = $root.proto.ChatMessage.fromObject(object.messages[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatHistoryResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {proto.ChatHistoryResp} message ChatHistoryResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatHistoryResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.messages = [];
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.channel = options.enums === String ? "ChatUnknown" : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            if (message.messages && message.messages.length) {
                object.messages = [];
                for (let j = 0; j < message.messages.length; ++j)
                    object.messages[j] = $root.proto.ChatMessage.toObject(message.messages[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this ChatHistoryResp to JSON.
         * @function toJSON
         * @memberof proto.ChatHistoryResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatHistoryResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatHistoryResp
         * @function getTypeUrl
         * @memberof proto.ChatHistoryResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatHistoryResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatHistoryResp";
        };

        return ChatHistoryResp;
    })();

    proto.ChatMessagePush = (function() {

        /**
         * Properties of a ChatMessagePush.
         * @memberof proto
         * @interface IChatMessagePush
         * @property {proto.IChatMessage|null} [message] ChatMessagePush message
         */

        /**
         * Constructs a new ChatMessagePush.
         * @memberof proto
         * @classdesc Represents a ChatMessagePush.
         * @implements IChatMessagePush
         * @constructor
         * @param {proto.IChatMessagePush=} [properties] Properties to set
         */
        function ChatMessagePush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatMessagePush message.
         * @member {proto.IChatMessage|null|undefined} message
         * @memberof proto.ChatMessagePush
         * @instance
         */
        ChatMessagePush.prototype.message = null;

        /**
         * Creates a new ChatMessagePush instance using the specified properties.
         * @function create
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.IChatMessagePush=} [properties] Properties to set
         * @returns {proto.ChatMessagePush} ChatMessagePush instance
         */
        ChatMessagePush.create = function create(properties) {
            return new ChatMessagePush(properties);
        };

        /**
         * Encodes the specified ChatMessagePush message. Does not implicitly {@link proto.ChatMessagePush.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.IChatMessagePush} message ChatMessagePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessagePush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                $root.proto.ChatMessage.encode(message.message, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ChatMessagePush message, length delimited. Does not implicitly {@link proto.ChatMessagePush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.IChatMessagePush} message ChatMessagePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessagePush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatMessagePush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatMessagePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatMessagePush} ChatMessagePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessagePush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatMessagePush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.message = $root.proto.ChatMessage.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatMessagePush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatMessagePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatMessagePush} ChatMessagePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessagePush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatMessagePush message.
         * @function verify
         * @memberof proto.ChatMessagePush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatMessagePush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.message != null && Object.hasOwnProperty.call(message, "message")) {
                let error = $root.proto.ChatMessage.verify(message.message, long + 1);
                if (error)
                    return "message." + error;
            }
            return null;
        };

        /**
         * Creates a ChatMessagePush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatMessagePush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatMessagePush} ChatMessagePush
         */
        ChatMessagePush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatMessagePush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatMessagePush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatMessagePush();
            if (object.message != null) {
                if (!$util.isObject(object.message))
                    throw TypeError(".proto.ChatMessagePush.message: object expected");
                message.message = $root.proto.ChatMessage.fromObject(object.message, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a ChatMessagePush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatMessagePush
         * @static
         * @param {proto.ChatMessagePush} message ChatMessagePush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatMessagePush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.message = null;
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                object.message = $root.proto.ChatMessage.toObject(message.message, options, q + 1);
            return object;
        };

        /**
         * Converts this ChatMessagePush to JSON.
         * @function toJSON
         * @memberof proto.ChatMessagePush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatMessagePush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatMessagePush
         * @function getTypeUrl
         * @memberof proto.ChatMessagePush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatMessagePush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatMessagePush";
        };

        return ChatMessagePush;
    })();

    proto.WorldChatHistoryPush = (function() {

        /**
         * Properties of a WorldChatHistoryPush.
         * @memberof proto
         * @interface IWorldChatHistoryPush
         * @property {proto.IChatHistoryResp|null} [history] WorldChatHistoryPush history
         */

        /**
         * Constructs a new WorldChatHistoryPush.
         * @memberof proto
         * @classdesc Represents a WorldChatHistoryPush.
         * @implements IWorldChatHistoryPush
         * @constructor
         * @param {proto.IWorldChatHistoryPush=} [properties] Properties to set
         */
        function WorldChatHistoryPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * WorldChatHistoryPush history.
         * @member {proto.IChatHistoryResp|null|undefined} history
         * @memberof proto.WorldChatHistoryPush
         * @instance
         */
        WorldChatHistoryPush.prototype.history = null;

        /**
         * Creates a new WorldChatHistoryPush instance using the specified properties.
         * @function create
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {proto.IWorldChatHistoryPush=} [properties] Properties to set
         * @returns {proto.WorldChatHistoryPush} WorldChatHistoryPush instance
         */
        WorldChatHistoryPush.create = function create(properties) {
            return new WorldChatHistoryPush(properties);
        };

        /**
         * Encodes the specified WorldChatHistoryPush message. Does not implicitly {@link proto.WorldChatHistoryPush.verify|verify} messages.
         * @function encode
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {proto.IWorldChatHistoryPush} message WorldChatHistoryPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WorldChatHistoryPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.history != null && Object.hasOwnProperty.call(message, "history"))
                $root.proto.ChatHistoryResp.encode(message.history, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified WorldChatHistoryPush message, length delimited. Does not implicitly {@link proto.WorldChatHistoryPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {proto.IWorldChatHistoryPush} message WorldChatHistoryPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WorldChatHistoryPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a WorldChatHistoryPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.WorldChatHistoryPush} WorldChatHistoryPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WorldChatHistoryPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.WorldChatHistoryPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.history = $root.proto.ChatHistoryResp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a WorldChatHistoryPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.WorldChatHistoryPush} WorldChatHistoryPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WorldChatHistoryPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a WorldChatHistoryPush message.
         * @function verify
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        WorldChatHistoryPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.history != null && Object.hasOwnProperty.call(message, "history")) {
                let error = $root.proto.ChatHistoryResp.verify(message.history, long + 1);
                if (error)
                    return "history." + error;
            }
            return null;
        };

        /**
         * Creates a WorldChatHistoryPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.WorldChatHistoryPush} WorldChatHistoryPush
         */
        WorldChatHistoryPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.WorldChatHistoryPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.WorldChatHistoryPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.WorldChatHistoryPush();
            if (object.history != null) {
                if (!$util.isObject(object.history))
                    throw TypeError(".proto.WorldChatHistoryPush.history: object expected");
                message.history = $root.proto.ChatHistoryResp.fromObject(object.history, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a WorldChatHistoryPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {proto.WorldChatHistoryPush} message WorldChatHistoryPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        WorldChatHistoryPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.history = null;
            if (message.history != null && Object.hasOwnProperty.call(message, "history"))
                object.history = $root.proto.ChatHistoryResp.toObject(message.history, options, q + 1);
            return object;
        };

        /**
         * Converts this WorldChatHistoryPush to JSON.
         * @function toJSON
         * @memberof proto.WorldChatHistoryPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        WorldChatHistoryPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for WorldChatHistoryPush
         * @function getTypeUrl
         * @memberof proto.WorldChatHistoryPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        WorldChatHistoryPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.WorldChatHistoryPush";
        };

        return WorldChatHistoryPush;
    })();

    /**
     * ChatChannel enum.
     * @name proto.ChatChannel
     * @enum {number}
     * @property {number} ChatUnknown=0 ChatUnknown value
     * @property {number} ChatWorld=1 ChatWorld value
     * @property {number} ChatRoom=2 ChatRoom value
     */
    proto.ChatChannel = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ChatUnknown"] = 0;
        values[valuesById[1] = "ChatWorld"] = 1;
        values[valuesById[2] = "ChatRoom"] = 2;
        return values;
    })();

    proto.ChatMessage = (function() {

        /**
         * Properties of a ChatMessage.
         * @memberof proto
         * @interface IChatMessage
         * @property {number|Long|null} [msgUid] ChatMessage msgUid
         * @property {proto.ChatChannel|null} [channel] ChatMessage channel
         * @property {number|Long|null} [senderId] ChatMessage senderId
         * @property {string|null} [senderName] ChatMessage senderName
         * @property {number|Long|null} [targetId] ChatMessage targetId
         * @property {string|null} [content] ChatMessage content
         * @property {number|Long|null} [timestamp] ChatMessage timestamp
         * @property {number|null} [sectorId] ChatMessage sectorId
         */

        /**
         * Constructs a new ChatMessage.
         * @memberof proto
         * @classdesc Represents a ChatMessage.
         * @implements IChatMessage
         * @constructor
         * @param {proto.IChatMessage=} [properties] Properties to set
         */
        function ChatMessage(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatMessage msgUid.
         * @member {number|Long} msgUid
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.msgUid = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatMessage channel.
         * @member {proto.ChatChannel} channel
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.channel = 0;

        /**
         * ChatMessage senderId.
         * @member {number|Long} senderId
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.senderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatMessage senderName.
         * @member {string} senderName
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.senderName = "";

        /**
         * ChatMessage targetId.
         * @member {number|Long} targetId
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.targetId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatMessage content.
         * @member {string} content
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.content = "";

        /**
         * ChatMessage timestamp.
         * @member {number|Long} timestamp
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.timestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChatMessage sectorId.
         * @member {number} sectorId
         * @memberof proto.ChatMessage
         * @instance
         */
        ChatMessage.prototype.sectorId = 0;

        /**
         * Creates a new ChatMessage instance using the specified properties.
         * @function create
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.IChatMessage=} [properties] Properties to set
         * @returns {proto.ChatMessage} ChatMessage instance
         */
        ChatMessage.create = function create(properties) {
            return new ChatMessage(properties);
        };

        /**
         * Encodes the specified ChatMessage message. Does not implicitly {@link proto.ChatMessage.verify|verify} messages.
         * @function encode
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.IChatMessage} message ChatMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessage.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msgUid != null && Object.hasOwnProperty.call(message, "msgUid"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.msgUid);
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.channel);
            if (message.senderId != null && Object.hasOwnProperty.call(message, "senderId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.senderId);
            if (message.senderName != null && Object.hasOwnProperty.call(message, "senderName"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.senderName);
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.targetId);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.content);
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.timestamp);
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.sectorId);
            return writer;
        };

        /**
         * Encodes the specified ChatMessage message, length delimited. Does not implicitly {@link proto.ChatMessage.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.IChatMessage} message ChatMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessage.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ChatMessage message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ChatMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ChatMessage} ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessage.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ChatMessage();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.msgUid = reader.int64();
                        break;
                    }
                case 2: {
                        message.channel = reader.int32();
                        break;
                    }
                case 3: {
                        message.senderId = reader.int64();
                        break;
                    }
                case 4: {
                        message.senderName = reader.string();
                        break;
                    }
                case 5: {
                        message.targetId = reader.int64();
                        break;
                    }
                case 6: {
                        message.content = reader.string();
                        break;
                    }
                case 7: {
                        message.timestamp = reader.int64();
                        break;
                    }
                case 8: {
                        message.sectorId = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ChatMessage message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ChatMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ChatMessage} ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessage.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChatMessage message.
         * @function verify
         * @memberof proto.ChatMessage
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChatMessage.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.msgUid != null && Object.hasOwnProperty.call(message, "msgUid"))
                if (!$util.isInteger(message.msgUid) && !(message.msgUid && $util.isInteger(message.msgUid.low) && $util.isInteger(message.msgUid.high)))
                    return "msgUid: integer|Long expected";
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                switch (message.channel) {
                default:
                    return "channel: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.senderId != null && Object.hasOwnProperty.call(message, "senderId"))
                if (!$util.isInteger(message.senderId) && !(message.senderId && $util.isInteger(message.senderId.low) && $util.isInteger(message.senderId.high)))
                    return "senderId: integer|Long expected";
            if (message.senderName != null && Object.hasOwnProperty.call(message, "senderName"))
                if (!$util.isString(message.senderName))
                    return "senderName: string expected";
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                if (!$util.isInteger(message.targetId) && !(message.targetId && $util.isInteger(message.targetId.low) && $util.isInteger(message.targetId.high)))
                    return "targetId: integer|Long expected";
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                if (!$util.isInteger(message.timestamp) && !(message.timestamp && $util.isInteger(message.timestamp.low) && $util.isInteger(message.timestamp.high)))
                    return "timestamp: integer|Long expected";
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            return null;
        };

        /**
         * Creates a ChatMessage message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ChatMessage
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ChatMessage} ChatMessage
         */
        ChatMessage.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ChatMessage)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ChatMessage: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ChatMessage();
            if (object.msgUid != null)
                if ($util.Long)
                    message.msgUid = $util.Long.fromValue(object.msgUid, false);
                else if (typeof object.msgUid === "string")
                    message.msgUid = parseInt(object.msgUid, 10);
                else if (typeof object.msgUid === "number")
                    message.msgUid = object.msgUid;
                else if (typeof object.msgUid === "object")
                    message.msgUid = new $util.LongBits(object.msgUid.low >>> 0, object.msgUid.high >>> 0).toNumber();
            switch (object.channel) {
            default:
                if (typeof object.channel === "number") {
                    message.channel = object.channel;
                    break;
                }
                break;
            case "ChatUnknown":
            case 0:
                message.channel = 0;
                break;
            case "ChatWorld":
            case 1:
                message.channel = 1;
                break;
            case "ChatRoom":
            case 2:
                message.channel = 2;
                break;
            }
            if (object.senderId != null)
                if ($util.Long)
                    message.senderId = $util.Long.fromValue(object.senderId, false);
                else if (typeof object.senderId === "string")
                    message.senderId = parseInt(object.senderId, 10);
                else if (typeof object.senderId === "number")
                    message.senderId = object.senderId;
                else if (typeof object.senderId === "object")
                    message.senderId = new $util.LongBits(object.senderId.low >>> 0, object.senderId.high >>> 0).toNumber();
            if (object.senderName != null)
                message.senderName = String(object.senderName);
            if (object.targetId != null)
                if ($util.Long)
                    message.targetId = $util.Long.fromValue(object.targetId, false);
                else if (typeof object.targetId === "string")
                    message.targetId = parseInt(object.targetId, 10);
                else if (typeof object.targetId === "number")
                    message.targetId = object.targetId;
                else if (typeof object.targetId === "object")
                    message.targetId = new $util.LongBits(object.targetId.low >>> 0, object.targetId.high >>> 0).toNumber();
            if (object.content != null)
                message.content = String(object.content);
            if (object.timestamp != null)
                if ($util.Long)
                    message.timestamp = $util.Long.fromValue(object.timestamp, false);
                else if (typeof object.timestamp === "string")
                    message.timestamp = parseInt(object.timestamp, 10);
                else if (typeof object.timestamp === "number")
                    message.timestamp = object.timestamp;
                else if (typeof object.timestamp === "object")
                    message.timestamp = new $util.LongBits(object.timestamp.low >>> 0, object.timestamp.high >>> 0).toNumber();
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            return message;
        };

        /**
         * Creates a plain object from a ChatMessage message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ChatMessage
         * @static
         * @param {proto.ChatMessage} message ChatMessage
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChatMessage.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.msgUid = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.msgUid = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.channel = options.enums === String ? "ChatUnknown" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.senderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.senderId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.senderName = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.targetId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.targetId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.content = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.timestamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.timestamp = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.sectorId = 0;
            }
            if (message.msgUid != null && Object.hasOwnProperty.call(message, "msgUid"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.msgUid = typeof message.msgUid === "number" ? BigInt(message.msgUid) : $util.Long.fromBits(message.msgUid.low >>> 0, message.msgUid.high >>> 0, false).toBigInt();
                else if (typeof message.msgUid === "number")
                    object.msgUid = options.longs === String ? String(message.msgUid) : message.msgUid;
                else
                    object.msgUid = options.longs === String ? $util.Long.prototype.toString.call(message.msgUid) : options.longs === Number ? new $util.LongBits(message.msgUid.low >>> 0, message.msgUid.high >>> 0).toNumber() : message.msgUid;
            if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === String ? $root.proto.ChatChannel[message.channel] === undefined ? message.channel : $root.proto.ChatChannel[message.channel] : message.channel;
            if (message.senderId != null && Object.hasOwnProperty.call(message, "senderId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.senderId = typeof message.senderId === "number" ? BigInt(message.senderId) : $util.Long.fromBits(message.senderId.low >>> 0, message.senderId.high >>> 0, false).toBigInt();
                else if (typeof message.senderId === "number")
                    object.senderId = options.longs === String ? String(message.senderId) : message.senderId;
                else
                    object.senderId = options.longs === String ? $util.Long.prototype.toString.call(message.senderId) : options.longs === Number ? new $util.LongBits(message.senderId.low >>> 0, message.senderId.high >>> 0).toNumber() : message.senderId;
            if (message.senderName != null && Object.hasOwnProperty.call(message, "senderName"))
                object.senderName = message.senderName;
            if (message.targetId != null && Object.hasOwnProperty.call(message, "targetId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.targetId = typeof message.targetId === "number" ? BigInt(message.targetId) : $util.Long.fromBits(message.targetId.low >>> 0, message.targetId.high >>> 0, false).toBigInt();
                else if (typeof message.targetId === "number")
                    object.targetId = options.longs === String ? String(message.targetId) : message.targetId;
                else
                    object.targetId = options.longs === String ? $util.Long.prototype.toString.call(message.targetId) : options.longs === Number ? new $util.LongBits(message.targetId.low >>> 0, message.targetId.high >>> 0).toNumber() : message.targetId;
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                object.content = message.content;
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.timestamp = typeof message.timestamp === "number" ? BigInt(message.timestamp) : $util.Long.fromBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0, false).toBigInt();
                else if (typeof message.timestamp === "number")
                    object.timestamp = options.longs === String ? String(message.timestamp) : message.timestamp;
                else
                    object.timestamp = options.longs === String ? $util.Long.prototype.toString.call(message.timestamp) : options.longs === Number ? new $util.LongBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0).toNumber() : message.timestamp;
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            return object;
        };

        /**
         * Converts this ChatMessage to JSON.
         * @function toJSON
         * @memberof proto.ChatMessage
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChatMessage.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ChatMessage
         * @function getTypeUrl
         * @memberof proto.ChatMessage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatMessage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ChatMessage";
        };

        return ChatMessage;
    })();

    /**
     * ErrorCode enum.
     * @name proto.ErrorCode
     * @enum {number}
     * @property {number} ErrOk=0 ErrOk value
     * @property {number} ErrSystem=1 ErrSystem value
     * @property {number} ErrInvalidParam=2 ErrInvalidParam value
     * @property {number} ErrNotLoggedIn=3 ErrNotLoggedIn value
     * @property {number} ErrServiceUnavailable=4 ErrServiceUnavailable value
     * @property {number} LoginNameInvalid=101 LoginNameInvalid value
     * @property {number} LoginAlreadyLogin=102 LoginAlreadyLogin value
     * @property {number} LoginSectorNotFound=103 LoginSectorNotFound value
     * @property {number} TicTacToeAlreadyMatching=201 TicTacToeAlreadyMatching value
     * @property {number} TicTacToeAlreadyInRoom=202 TicTacToeAlreadyInRoom value
     * @property {number} TicTacToeNotMatching=203 TicTacToeNotMatching value
     * @property {number} TicTacToeNotInRoom=204 TicTacToeNotInRoom value
     * @property {number} TicTacToeRoomFinished=205 TicTacToeRoomFinished value
     * @property {number} TicTacToeNotYourTurn=206 TicTacToeNotYourTurn value
     * @property {number} TicTacToeCellOccupied=207 TicTacToeCellOccupied value
     * @property {number} TicTacToeInvalidCell=208 TicTacToeInvalidCell value
     * @property {number} TicTacToeDrawAlreadyPending=209 TicTacToeDrawAlreadyPending value
     * @property {number} TicTacToeDrawNotPending=210 TicTacToeDrawNotPending value
     * @property {number} TicTacToeDrawSelfRespond=211 TicTacToeDrawSelfRespond value
     * @property {number} ChatContentEmpty=301 ChatContentEmpty value
     * @property {number} ChatContentTooLong=302 ChatContentTooLong value
     * @property {number} ChatChannelInvalid=303 ChatChannelInvalid value
     * @property {number} ChatNotInRoom=304 ChatNotInRoom value
     */
    proto.ErrorCode = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ErrOk"] = 0;
        values[valuesById[1] = "ErrSystem"] = 1;
        values[valuesById[2] = "ErrInvalidParam"] = 2;
        values[valuesById[3] = "ErrNotLoggedIn"] = 3;
        values[valuesById[4] = "ErrServiceUnavailable"] = 4;
        values[valuesById[101] = "LoginNameInvalid"] = 101;
        values[valuesById[102] = "LoginAlreadyLogin"] = 102;
        values[valuesById[103] = "LoginSectorNotFound"] = 103;
        values[valuesById[201] = "TicTacToeAlreadyMatching"] = 201;
        values[valuesById[202] = "TicTacToeAlreadyInRoom"] = 202;
        values[valuesById[203] = "TicTacToeNotMatching"] = 203;
        values[valuesById[204] = "TicTacToeNotInRoom"] = 204;
        values[valuesById[205] = "TicTacToeRoomFinished"] = 205;
        values[valuesById[206] = "TicTacToeNotYourTurn"] = 206;
        values[valuesById[207] = "TicTacToeCellOccupied"] = 207;
        values[valuesById[208] = "TicTacToeInvalidCell"] = 208;
        values[valuesById[209] = "TicTacToeDrawAlreadyPending"] = 209;
        values[valuesById[210] = "TicTacToeDrawNotPending"] = 210;
        values[valuesById[211] = "TicTacToeDrawSelfRespond"] = 211;
        values[valuesById[301] = "ChatContentEmpty"] = 301;
        values[valuesById[302] = "ChatContentTooLong"] = 302;
        values[valuesById[303] = "ChatChannelInvalid"] = 303;
        values[valuesById[304] = "ChatNotInRoom"] = 304;
        return values;
    })();

    proto.ClientMsg = (function() {

        /**
         * Properties of a ClientMsg.
         * @memberof proto
         * @interface IClientMsg
         * @property {proto.MsgId|null} [msgId] ClientMsg msgId
         * @property {Uint8Array|null} [body] ClientMsg body
         */

        /**
         * Constructs a new ClientMsg.
         * @memberof proto
         * @classdesc Represents a ClientMsg.
         * @implements IClientMsg
         * @constructor
         * @param {proto.IClientMsg=} [properties] Properties to set
         */
        function ClientMsg(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ClientMsg msgId.
         * @member {proto.MsgId} msgId
         * @memberof proto.ClientMsg
         * @instance
         */
        ClientMsg.prototype.msgId = 0;

        /**
         * ClientMsg body.
         * @member {Uint8Array} body
         * @memberof proto.ClientMsg
         * @instance
         */
        ClientMsg.prototype.body = $util.newBuffer([]);

        /**
         * Creates a new ClientMsg instance using the specified properties.
         * @function create
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.IClientMsg=} [properties] Properties to set
         * @returns {proto.ClientMsg} ClientMsg instance
         */
        ClientMsg.create = function create(properties) {
            return new ClientMsg(properties);
        };

        /**
         * Encodes the specified ClientMsg message. Does not implicitly {@link proto.ClientMsg.verify|verify} messages.
         * @function encode
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.IClientMsg} message ClientMsg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientMsg.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msgId != null && Object.hasOwnProperty.call(message, "msgId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.msgId);
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.body);
            return writer;
        };

        /**
         * Encodes the specified ClientMsg message, length delimited. Does not implicitly {@link proto.ClientMsg.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.IClientMsg} message ClientMsg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientMsg.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ClientMsg message from the specified reader or buffer.
         * @function decode
         * @memberof proto.ClientMsg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.ClientMsg} ClientMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientMsg.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.ClientMsg();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.msgId = reader.int32();
                        break;
                    }
                case 2: {
                        message.body = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a ClientMsg message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.ClientMsg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.ClientMsg} ClientMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientMsg.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ClientMsg message.
         * @function verify
         * @memberof proto.ClientMsg
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ClientMsg.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.msgId != null && Object.hasOwnProperty.call(message, "msgId"))
                switch (message.msgId) {
                default:
                    return "msgId: enum value expected";
                case 0:
                case 101:
                case 102:
                case 103:
                case 104:
                case 105:
                case 106:
                case 107:
                case 108:
                case 150:
                case 152:
                case 154:
                case 156:
                case 158:
                case 160:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 212:
                case 213:
                case 214:
                case 250:
                case 252:
                case 254:
                case 256:
                case 258:
                case 260:
                case 262:
                case 301:
                case 302:
                case 303:
                case 304:
                case 350:
                case 352:
                    break;
                }
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                if (!(message.body && typeof message.body.length === "number" || $util.isString(message.body)))
                    return "body: buffer expected";
            return null;
        };

        /**
         * Creates a ClientMsg message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.ClientMsg
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.ClientMsg} ClientMsg
         */
        ClientMsg.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.ClientMsg)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.ClientMsg: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.ClientMsg();
            switch (object.msgId) {
            default:
                if (typeof object.msgId === "number") {
                    message.msgId = object.msgId;
                    break;
                }
                break;
            case "MsgUnknown":
            case 0:
                message.msgId = 0;
                break;
            case "MsgHeartBeatReq":
            case 101:
                message.msgId = 101;
                break;
            case "MsgHeartBeatResp":
            case 102:
                message.msgId = 102;
                break;
            case "MsgAccountLoginReq":
            case 103:
                message.msgId = 103;
                break;
            case "MsgAccountLoginResp":
            case 104:
                message.msgId = 104;
                break;
            case "MsgSectorListReq":
            case 105:
                message.msgId = 105;
                break;
            case "MsgSectorListResp":
            case 106:
                message.msgId = 106;
                break;
            case "MsgPlayerLoginReq":
            case 107:
                message.msgId = 107;
                break;
            case "MsgPlayerLoginResp":
            case 108:
                message.msgId = 108;
                break;
            case "MsgAccountFailPush":
            case 150:
                message.msgId = 150;
                break;
            case "MsgAccountLogoutPush":
            case 152:
                message.msgId = 152;
                break;
            case "MsgPlayerLoginFinishPush":
            case 154:
                message.msgId = 154;
                break;
            case "MsgPlayerInfoPush":
            case 156:
                message.msgId = 156;
                break;
            case "MsgGameTimeSyncPush":
            case 158:
                message.msgId = 158;
                break;
            case "MsgPlayerDayChangedPush":
            case 160:
                message.msgId = 160;
                break;
            case "MsgTicTacToeMatchStartReq":
            case 201:
                message.msgId = 201;
                break;
            case "MsgTicTacToeMatchStartResp":
            case 202:
                message.msgId = 202;
                break;
            case "MsgTicTacToeMatchCancelReq":
            case 203:
                message.msgId = 203;
                break;
            case "MsgTicTacToeMatchCancelResp":
            case 204:
                message.msgId = 204;
                break;
            case "MsgTicTacToeMoveReq":
            case 205:
                message.msgId = 205;
                break;
            case "MsgTicTacToeMoveResp":
            case 206:
                message.msgId = 206;
                break;
            case "MsgTicTacToeResignReq":
            case 207:
                message.msgId = 207;
                break;
            case "MsgTicTacToeResignResp":
            case 208:
                message.msgId = 208;
                break;
            case "MsgTicTacToeDrawOfferReq":
            case 209:
                message.msgId = 209;
                break;
            case "MsgTicTacToeDrawOfferResp":
            case 210:
                message.msgId = 210;
                break;
            case "MsgTicTacToeDrawRespondReq":
            case 211:
                message.msgId = 211;
                break;
            case "MsgTicTacToeDrawRespondResp":
            case 212:
                message.msgId = 212;
                break;
            case "MsgTicTacToeRecordListReq":
            case 213:
                message.msgId = 213;
                break;
            case "MsgTicTacToeRecordListResp":
            case 214:
                message.msgId = 214;
                break;
            case "MsgTicTacToeMatchSuccessPush":
            case 250:
                message.msgId = 250;
                break;
            case "MsgTicTacToeRoomSnapshotPush":
            case 252:
                message.msgId = 252;
                break;
            case "MsgTicTacToeMovePush":
            case 254:
                message.msgId = 254;
                break;
            case "MsgTicTacToeDrawOfferPush":
            case 256:
                message.msgId = 256;
                break;
            case "MsgTicTacToeDrawResultPush":
            case 258:
                message.msgId = 258;
                break;
            case "MsgTicTacToePlayerStatusPush":
            case 260:
                message.msgId = 260;
                break;
            case "MsgTicTacToeGameOverPush":
            case 262:
                message.msgId = 262;
                break;
            case "MsgChatSendReq":
            case 301:
                message.msgId = 301;
                break;
            case "MsgChatSendResp":
            case 302:
                message.msgId = 302;
                break;
            case "MsgChatHistoryReq":
            case 303:
                message.msgId = 303;
                break;
            case "MsgChatHistoryResp":
            case 304:
                message.msgId = 304;
                break;
            case "MsgChatMessagePush":
            case 350:
                message.msgId = 350;
                break;
            case "MsgWorldChatHistoryPush":
            case 352:
                message.msgId = 352;
                break;
            }
            if (object.body != null)
                if (typeof object.body === "string")
                    $util.base64.decode(object.body, message.body = $util.newBuffer($util.base64.length(object.body)), 0);
                else if (object.body.length >= 0)
                    message.body = object.body;
            return message;
        };

        /**
         * Creates a plain object from a ClientMsg message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.ClientMsg
         * @static
         * @param {proto.ClientMsg} message ClientMsg
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ClientMsg.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.msgId = options.enums === String ? "MsgUnknown" : 0;
                if (options.bytes === String)
                    object.body = "";
                else {
                    object.body = [];
                    if (options.bytes !== Array)
                        object.body = $util.newBuffer(object.body);
                }
            }
            if (message.msgId != null && Object.hasOwnProperty.call(message, "msgId"))
                object.msgId = options.enums === String ? $root.proto.MsgId[message.msgId] === undefined ? message.msgId : $root.proto.MsgId[message.msgId] : message.msgId;
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                object.body = options.bytes === String ? $util.base64.encode(message.body, 0, message.body.length) : options.bytes === Array ? Array.prototype.slice.call(message.body) : message.body;
            return object;
        };

        /**
         * Converts this ClientMsg to JSON.
         * @function toJSON
         * @memberof proto.ClientMsg
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ClientMsg.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ClientMsg
         * @function getTypeUrl
         * @memberof proto.ClientMsg
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ClientMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.ClientMsg";
        };

        return ClientMsg;
    })();

    /**
     * LoginType enum.
     * @name proto.LoginType
     * @enum {number}
     * @property {number} LoginUnknown=0 LoginUnknown value
     * @property {number} LoginDebug=1 LoginDebug value
     */
    proto.LoginType = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "LoginUnknown"] = 0;
        values[valuesById[1] = "LoginDebug"] = 1;
        return values;
    })();

    proto.HeadProfile = (function() {

        /**
         * Properties of a HeadProfile.
         * @memberof proto
         * @interface IHeadProfile
         * @property {number|null} [avatarId] HeadProfile avatarId
         * @property {number|null} [frameId] HeadProfile frameId
         */

        /**
         * Constructs a new HeadProfile.
         * @memberof proto
         * @classdesc Represents a HeadProfile.
         * @implements IHeadProfile
         * @constructor
         * @param {proto.IHeadProfile=} [properties] Properties to set
         */
        function HeadProfile(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HeadProfile avatarId.
         * @member {number} avatarId
         * @memberof proto.HeadProfile
         * @instance
         */
        HeadProfile.prototype.avatarId = 0;

        /**
         * HeadProfile frameId.
         * @member {number} frameId
         * @memberof proto.HeadProfile
         * @instance
         */
        HeadProfile.prototype.frameId = 0;

        /**
         * Creates a new HeadProfile instance using the specified properties.
         * @function create
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.IHeadProfile=} [properties] Properties to set
         * @returns {proto.HeadProfile} HeadProfile instance
         */
        HeadProfile.create = function create(properties) {
            return new HeadProfile(properties);
        };

        /**
         * Encodes the specified HeadProfile message. Does not implicitly {@link proto.HeadProfile.verify|verify} messages.
         * @function encode
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.IHeadProfile} message HeadProfile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeadProfile.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.avatarId != null && Object.hasOwnProperty.call(message, "avatarId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.avatarId);
            if (message.frameId != null && Object.hasOwnProperty.call(message, "frameId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.frameId);
            return writer;
        };

        /**
         * Encodes the specified HeadProfile message, length delimited. Does not implicitly {@link proto.HeadProfile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.IHeadProfile} message HeadProfile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeadProfile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a HeadProfile message from the specified reader or buffer.
         * @function decode
         * @memberof proto.HeadProfile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.HeadProfile} HeadProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeadProfile.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.HeadProfile();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.avatarId = reader.int32();
                        break;
                    }
                case 2: {
                        message.frameId = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a HeadProfile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.HeadProfile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.HeadProfile} HeadProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeadProfile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HeadProfile message.
         * @function verify
         * @memberof proto.HeadProfile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HeadProfile.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.avatarId != null && Object.hasOwnProperty.call(message, "avatarId"))
                if (!$util.isInteger(message.avatarId))
                    return "avatarId: integer expected";
            if (message.frameId != null && Object.hasOwnProperty.call(message, "frameId"))
                if (!$util.isInteger(message.frameId))
                    return "frameId: integer expected";
            return null;
        };

        /**
         * Creates a HeadProfile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.HeadProfile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.HeadProfile} HeadProfile
         */
        HeadProfile.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.HeadProfile)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.HeadProfile: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.HeadProfile();
            if (object.avatarId != null)
                message.avatarId = object.avatarId | 0;
            if (object.frameId != null)
                message.frameId = object.frameId | 0;
            return message;
        };

        /**
         * Creates a plain object from a HeadProfile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.HeadProfile
         * @static
         * @param {proto.HeadProfile} message HeadProfile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HeadProfile.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.avatarId = 0;
                object.frameId = 0;
            }
            if (message.avatarId != null && Object.hasOwnProperty.call(message, "avatarId"))
                object.avatarId = message.avatarId;
            if (message.frameId != null && Object.hasOwnProperty.call(message, "frameId"))
                object.frameId = message.frameId;
            return object;
        };

        /**
         * Converts this HeadProfile to JSON.
         * @function toJSON
         * @memberof proto.HeadProfile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HeadProfile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for HeadProfile
         * @function getTypeUrl
         * @memberof proto.HeadProfile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HeadProfile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.HeadProfile";
        };

        return HeadProfile;
    })();

    proto.TicTacToeStatsBrief = (function() {

        /**
         * Properties of a TicTacToeStatsBrief.
         * @memberof proto
         * @interface ITicTacToeStatsBrief
         * @property {number|null} [wins] TicTacToeStatsBrief wins
         * @property {number|null} [losses] TicTacToeStatsBrief losses
         * @property {number|null} [draws] TicTacToeStatsBrief draws
         */

        /**
         * Constructs a new TicTacToeStatsBrief.
         * @memberof proto
         * @classdesc Represents a TicTacToeStatsBrief.
         * @implements ITicTacToeStatsBrief
         * @constructor
         * @param {proto.ITicTacToeStatsBrief=} [properties] Properties to set
         */
        function TicTacToeStatsBrief(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeStatsBrief wins.
         * @member {number} wins
         * @memberof proto.TicTacToeStatsBrief
         * @instance
         */
        TicTacToeStatsBrief.prototype.wins = 0;

        /**
         * TicTacToeStatsBrief losses.
         * @member {number} losses
         * @memberof proto.TicTacToeStatsBrief
         * @instance
         */
        TicTacToeStatsBrief.prototype.losses = 0;

        /**
         * TicTacToeStatsBrief draws.
         * @member {number} draws
         * @memberof proto.TicTacToeStatsBrief
         * @instance
         */
        TicTacToeStatsBrief.prototype.draws = 0;

        /**
         * Creates a new TicTacToeStatsBrief instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {proto.ITicTacToeStatsBrief=} [properties] Properties to set
         * @returns {proto.TicTacToeStatsBrief} TicTacToeStatsBrief instance
         */
        TicTacToeStatsBrief.create = function create(properties) {
            return new TicTacToeStatsBrief(properties);
        };

        /**
         * Encodes the specified TicTacToeStatsBrief message. Does not implicitly {@link proto.TicTacToeStatsBrief.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {proto.ITicTacToeStatsBrief} message TicTacToeStatsBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeStatsBrief.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.wins != null && Object.hasOwnProperty.call(message, "wins"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.wins);
            if (message.losses != null && Object.hasOwnProperty.call(message, "losses"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.losses);
            if (message.draws != null && Object.hasOwnProperty.call(message, "draws"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.draws);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeStatsBrief message, length delimited. Does not implicitly {@link proto.TicTacToeStatsBrief.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {proto.ITicTacToeStatsBrief} message TicTacToeStatsBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeStatsBrief.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeStatsBrief message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeStatsBrief} TicTacToeStatsBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeStatsBrief.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeStatsBrief();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.wins = reader.int32();
                        break;
                    }
                case 2: {
                        message.losses = reader.int32();
                        break;
                    }
                case 3: {
                        message.draws = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeStatsBrief message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeStatsBrief} TicTacToeStatsBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeStatsBrief.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeStatsBrief message.
         * @function verify
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeStatsBrief.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.wins != null && Object.hasOwnProperty.call(message, "wins"))
                if (!$util.isInteger(message.wins))
                    return "wins: integer expected";
            if (message.losses != null && Object.hasOwnProperty.call(message, "losses"))
                if (!$util.isInteger(message.losses))
                    return "losses: integer expected";
            if (message.draws != null && Object.hasOwnProperty.call(message, "draws"))
                if (!$util.isInteger(message.draws))
                    return "draws: integer expected";
            return null;
        };

        /**
         * Creates a TicTacToeStatsBrief message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeStatsBrief} TicTacToeStatsBrief
         */
        TicTacToeStatsBrief.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeStatsBrief)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeStatsBrief: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeStatsBrief();
            if (object.wins != null)
                message.wins = object.wins | 0;
            if (object.losses != null)
                message.losses = object.losses | 0;
            if (object.draws != null)
                message.draws = object.draws | 0;
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeStatsBrief message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {proto.TicTacToeStatsBrief} message TicTacToeStatsBrief
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeStatsBrief.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.wins = 0;
                object.losses = 0;
                object.draws = 0;
            }
            if (message.wins != null && Object.hasOwnProperty.call(message, "wins"))
                object.wins = message.wins;
            if (message.losses != null && Object.hasOwnProperty.call(message, "losses"))
                object.losses = message.losses;
            if (message.draws != null && Object.hasOwnProperty.call(message, "draws"))
                object.draws = message.draws;
            return object;
        };

        /**
         * Converts this TicTacToeStatsBrief to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeStatsBrief
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeStatsBrief.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeStatsBrief
         * @function getTypeUrl
         * @memberof proto.TicTacToeStatsBrief
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeStatsBrief.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeStatsBrief";
        };

        return TicTacToeStatsBrief;
    })();

    proto.PlayerBrief = (function() {

        /**
         * Properties of a PlayerBrief.
         * @memberof proto
         * @interface IPlayerBrief
         * @property {number|Long|null} [playerId] PlayerBrief playerId
         * @property {string|null} [nickname] PlayerBrief nickname
         * @property {boolean|null} [online] PlayerBrief online
         * @property {proto.IHeadProfile|null} [head] PlayerBrief head
         * @property {number|null} [sectorId] PlayerBrief sectorId
         * @property {proto.ITicTacToeStatsBrief|null} [ticTacToeStats] PlayerBrief ticTacToeStats
         */

        /**
         * Constructs a new PlayerBrief.
         * @memberof proto
         * @classdesc Represents a PlayerBrief.
         * @implements IPlayerBrief
         * @constructor
         * @param {proto.IPlayerBrief=} [properties] Properties to set
         */
        function PlayerBrief(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerBrief playerId.
         * @member {number|Long} playerId
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerBrief nickname.
         * @member {string} nickname
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.nickname = "";

        /**
         * PlayerBrief online.
         * @member {boolean} online
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.online = false;

        /**
         * PlayerBrief head.
         * @member {proto.IHeadProfile|null|undefined} head
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.head = null;

        /**
         * PlayerBrief sectorId.
         * @member {number} sectorId
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.sectorId = 0;

        /**
         * PlayerBrief ticTacToeStats.
         * @member {proto.ITicTacToeStatsBrief|null|undefined} ticTacToeStats
         * @memberof proto.PlayerBrief
         * @instance
         */
        PlayerBrief.prototype.ticTacToeStats = null;

        /**
         * Creates a new PlayerBrief instance using the specified properties.
         * @function create
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.IPlayerBrief=} [properties] Properties to set
         * @returns {proto.PlayerBrief} PlayerBrief instance
         */
        PlayerBrief.create = function create(properties) {
            return new PlayerBrief(properties);
        };

        /**
         * Encodes the specified PlayerBrief message. Does not implicitly {@link proto.PlayerBrief.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.IPlayerBrief} message PlayerBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerBrief.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.playerId);
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.nickname);
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.online);
            if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                $root.proto.HeadProfile.encode(message.head, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.sectorId);
            if (message.ticTacToeStats != null && Object.hasOwnProperty.call(message, "ticTacToeStats"))
                $root.proto.TicTacToeStatsBrief.encode(message.ticTacToeStats, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified PlayerBrief message, length delimited. Does not implicitly {@link proto.PlayerBrief.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.IPlayerBrief} message PlayerBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerBrief.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerBrief message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerBrief} PlayerBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerBrief.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerBrief();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 2: {
                        message.nickname = reader.string();
                        break;
                    }
                case 3: {
                        message.online = reader.bool();
                        break;
                    }
                case 4: {
                        message.head = $root.proto.HeadProfile.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.sectorId = reader.int32();
                        break;
                    }
                case 6: {
                        message.ticTacToeStats = $root.proto.TicTacToeStatsBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerBrief message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerBrief} PlayerBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerBrief.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerBrief message.
         * @function verify
         * @memberof proto.PlayerBrief
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerBrief.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                if (!$util.isString(message.nickname))
                    return "nickname: string expected";
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                if (typeof message.online !== "boolean")
                    return "online: boolean expected";
            if (message.head != null && Object.hasOwnProperty.call(message, "head")) {
                let error = $root.proto.HeadProfile.verify(message.head, long + 1);
                if (error)
                    return "head." + error;
            }
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            if (message.ticTacToeStats != null && Object.hasOwnProperty.call(message, "ticTacToeStats")) {
                let error = $root.proto.TicTacToeStatsBrief.verify(message.ticTacToeStats, long + 1);
                if (error)
                    return "ticTacToeStats." + error;
            }
            return null;
        };

        /**
         * Creates a PlayerBrief message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerBrief
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerBrief} PlayerBrief
         */
        PlayerBrief.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerBrief)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerBrief: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerBrief();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.nickname != null)
                message.nickname = String(object.nickname);
            if (object.online != null)
                message.online = Boolean(object.online);
            if (object.head != null) {
                if (!$util.isObject(object.head))
                    throw TypeError(".proto.PlayerBrief.head: object expected");
                message.head = $root.proto.HeadProfile.fromObject(object.head, long + 1);
            }
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            if (object.ticTacToeStats != null) {
                if (!$util.isObject(object.ticTacToeStats))
                    throw TypeError(".proto.PlayerBrief.ticTacToeStats: object expected");
                message.ticTacToeStats = $root.proto.TicTacToeStatsBrief.fromObject(object.ticTacToeStats, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a PlayerBrief message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerBrief
         * @static
         * @param {proto.PlayerBrief} message PlayerBrief
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerBrief.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.nickname = "";
                object.online = false;
                object.head = null;
                object.sectorId = 0;
                object.ticTacToeStats = null;
            }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                object.nickname = message.nickname;
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                object.online = message.online;
            if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                object.head = $root.proto.HeadProfile.toObject(message.head, options, q + 1);
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            if (message.ticTacToeStats != null && Object.hasOwnProperty.call(message, "ticTacToeStats"))
                object.ticTacToeStats = $root.proto.TicTacToeStatsBrief.toObject(message.ticTacToeStats, options, q + 1);
            return object;
        };

        /**
         * Converts this PlayerBrief to JSON.
         * @function toJSON
         * @memberof proto.PlayerBrief
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerBrief.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerBrief
         * @function getTypeUrl
         * @memberof proto.PlayerBrief
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerBrief.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerBrief";
        };

        return PlayerBrief;
    })();

    /**
     * GameType enum.
     * @name proto.GameType
     * @enum {number}
     * @property {number} GameUnknown=0 GameUnknown value
     * @property {number} GameTicTacToe=1 GameTicTacToe value
     */
    proto.GameType = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "GameUnknown"] = 0;
        values[valuesById[1] = "GameTicTacToe"] = 1;
        return values;
    })();

    proto.SectorInfo = (function() {

        /**
         * Properties of a SectorInfo.
         * @memberof proto
         * @interface ISectorInfo
         * @property {number|null} [sectorId] SectorInfo sectorId
         * @property {string|null} [sectorName] SectorInfo sectorName
         * @property {number|null} [status] SectorInfo status
         * @property {boolean|null} [hasRole] SectorInfo hasRole
         * @property {string|null} [roleNickname] SectorInfo roleNickname
         */

        /**
         * Constructs a new SectorInfo.
         * @memberof proto
         * @classdesc Represents a SectorInfo.
         * @implements ISectorInfo
         * @constructor
         * @param {proto.ISectorInfo=} [properties] Properties to set
         */
        function SectorInfo(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SectorInfo sectorId.
         * @member {number} sectorId
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.sectorId = 0;

        /**
         * SectorInfo sectorName.
         * @member {string} sectorName
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.sectorName = "";

        /**
         * SectorInfo status.
         * @member {number} status
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.status = 0;

        /**
         * SectorInfo hasRole.
         * @member {boolean} hasRole
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.hasRole = false;

        /**
         * SectorInfo roleNickname.
         * @member {string} roleNickname
         * @memberof proto.SectorInfo
         * @instance
         */
        SectorInfo.prototype.roleNickname = "";

        /**
         * Creates a new SectorInfo instance using the specified properties.
         * @function create
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.ISectorInfo=} [properties] Properties to set
         * @returns {proto.SectorInfo} SectorInfo instance
         */
        SectorInfo.create = function create(properties) {
            return new SectorInfo(properties);
        };

        /**
         * Encodes the specified SectorInfo message. Does not implicitly {@link proto.SectorInfo.verify|verify} messages.
         * @function encode
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.ISectorInfo} message SectorInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorInfo.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.sectorId);
            if (message.sectorName != null && Object.hasOwnProperty.call(message, "sectorName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.sectorName);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.status);
            if (message.hasRole != null && Object.hasOwnProperty.call(message, "hasRole"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.hasRole);
            if (message.roleNickname != null && Object.hasOwnProperty.call(message, "roleNickname"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.roleNickname);
            return writer;
        };

        /**
         * Encodes the specified SectorInfo message, length delimited. Does not implicitly {@link proto.SectorInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.ISectorInfo} message SectorInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SectorInfo message from the specified reader or buffer.
         * @function decode
         * @memberof proto.SectorInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.SectorInfo} SectorInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.SectorInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sectorId = reader.int32();
                        break;
                    }
                case 2: {
                        message.sectorName = reader.string();
                        break;
                    }
                case 3: {
                        message.status = reader.int32();
                        break;
                    }
                case 4: {
                        message.hasRole = reader.bool();
                        break;
                    }
                case 5: {
                        message.roleNickname = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a SectorInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.SectorInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.SectorInfo} SectorInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SectorInfo message.
         * @function verify
         * @memberof proto.SectorInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SectorInfo.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            if (message.sectorName != null && Object.hasOwnProperty.call(message, "sectorName"))
                if (!$util.isString(message.sectorName))
                    return "sectorName: string expected";
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.hasRole != null && Object.hasOwnProperty.call(message, "hasRole"))
                if (typeof message.hasRole !== "boolean")
                    return "hasRole: boolean expected";
            if (message.roleNickname != null && Object.hasOwnProperty.call(message, "roleNickname"))
                if (!$util.isString(message.roleNickname))
                    return "roleNickname: string expected";
            return null;
        };

        /**
         * Creates a SectorInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.SectorInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.SectorInfo} SectorInfo
         */
        SectorInfo.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.SectorInfo)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.SectorInfo: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.SectorInfo();
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            if (object.sectorName != null)
                message.sectorName = String(object.sectorName);
            if (object.status != null)
                message.status = object.status | 0;
            if (object.hasRole != null)
                message.hasRole = Boolean(object.hasRole);
            if (object.roleNickname != null)
                message.roleNickname = String(object.roleNickname);
            return message;
        };

        /**
         * Creates a plain object from a SectorInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.SectorInfo
         * @static
         * @param {proto.SectorInfo} message SectorInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SectorInfo.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.sectorId = 0;
                object.sectorName = "";
                object.status = 0;
                object.hasRole = false;
                object.roleNickname = "";
            }
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            if (message.sectorName != null && Object.hasOwnProperty.call(message, "sectorName"))
                object.sectorName = message.sectorName;
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                object.status = message.status;
            if (message.hasRole != null && Object.hasOwnProperty.call(message, "hasRole"))
                object.hasRole = message.hasRole;
            if (message.roleNickname != null && Object.hasOwnProperty.call(message, "roleNickname"))
                object.roleNickname = message.roleNickname;
            return object;
        };

        /**
         * Converts this SectorInfo to JSON.
         * @function toJSON
         * @memberof proto.SectorInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SectorInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SectorInfo
         * @function getTypeUrl
         * @memberof proto.SectorInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SectorInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.SectorInfo";
        };

        return SectorInfo;
    })();

    /**
     * MsgId enum.
     * @name proto.MsgId
     * @enum {number}
     * @property {number} MsgUnknown=0 MsgUnknown value
     * @property {number} MsgHeartBeatReq=101 MsgHeartBeatReq value
     * @property {number} MsgHeartBeatResp=102 MsgHeartBeatResp value
     * @property {number} MsgAccountLoginReq=103 MsgAccountLoginReq value
     * @property {number} MsgAccountLoginResp=104 MsgAccountLoginResp value
     * @property {number} MsgSectorListReq=105 MsgSectorListReq value
     * @property {number} MsgSectorListResp=106 MsgSectorListResp value
     * @property {number} MsgPlayerLoginReq=107 MsgPlayerLoginReq value
     * @property {number} MsgPlayerLoginResp=108 MsgPlayerLoginResp value
     * @property {number} MsgAccountFailPush=150 MsgAccountFailPush value
     * @property {number} MsgAccountLogoutPush=152 MsgAccountLogoutPush value
     * @property {number} MsgPlayerLoginFinishPush=154 MsgPlayerLoginFinishPush value
     * @property {number} MsgPlayerInfoPush=156 MsgPlayerInfoPush value
     * @property {number} MsgGameTimeSyncPush=158 MsgGameTimeSyncPush value
     * @property {number} MsgPlayerDayChangedPush=160 MsgPlayerDayChangedPush value
     * @property {number} MsgTicTacToeMatchStartReq=201 MsgTicTacToeMatchStartReq value
     * @property {number} MsgTicTacToeMatchStartResp=202 MsgTicTacToeMatchStartResp value
     * @property {number} MsgTicTacToeMatchCancelReq=203 MsgTicTacToeMatchCancelReq value
     * @property {number} MsgTicTacToeMatchCancelResp=204 MsgTicTacToeMatchCancelResp value
     * @property {number} MsgTicTacToeMoveReq=205 MsgTicTacToeMoveReq value
     * @property {number} MsgTicTacToeMoveResp=206 MsgTicTacToeMoveResp value
     * @property {number} MsgTicTacToeResignReq=207 MsgTicTacToeResignReq value
     * @property {number} MsgTicTacToeResignResp=208 MsgTicTacToeResignResp value
     * @property {number} MsgTicTacToeDrawOfferReq=209 MsgTicTacToeDrawOfferReq value
     * @property {number} MsgTicTacToeDrawOfferResp=210 MsgTicTacToeDrawOfferResp value
     * @property {number} MsgTicTacToeDrawRespondReq=211 MsgTicTacToeDrawRespondReq value
     * @property {number} MsgTicTacToeDrawRespondResp=212 MsgTicTacToeDrawRespondResp value
     * @property {number} MsgTicTacToeRecordListReq=213 MsgTicTacToeRecordListReq value
     * @property {number} MsgTicTacToeRecordListResp=214 MsgTicTacToeRecordListResp value
     * @property {number} MsgTicTacToeMatchSuccessPush=250 MsgTicTacToeMatchSuccessPush value
     * @property {number} MsgTicTacToeRoomSnapshotPush=252 MsgTicTacToeRoomSnapshotPush value
     * @property {number} MsgTicTacToeMovePush=254 MsgTicTacToeMovePush value
     * @property {number} MsgTicTacToeDrawOfferPush=256 MsgTicTacToeDrawOfferPush value
     * @property {number} MsgTicTacToeDrawResultPush=258 MsgTicTacToeDrawResultPush value
     * @property {number} MsgTicTacToePlayerStatusPush=260 MsgTicTacToePlayerStatusPush value
     * @property {number} MsgTicTacToeGameOverPush=262 MsgTicTacToeGameOverPush value
     * @property {number} MsgChatSendReq=301 MsgChatSendReq value
     * @property {number} MsgChatSendResp=302 MsgChatSendResp value
     * @property {number} MsgChatHistoryReq=303 MsgChatHistoryReq value
     * @property {number} MsgChatHistoryResp=304 MsgChatHistoryResp value
     * @property {number} MsgChatMessagePush=350 MsgChatMessagePush value
     * @property {number} MsgWorldChatHistoryPush=352 MsgWorldChatHistoryPush value
     */
    proto.MsgId = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "MsgUnknown"] = 0;
        values[valuesById[101] = "MsgHeartBeatReq"] = 101;
        values[valuesById[102] = "MsgHeartBeatResp"] = 102;
        values[valuesById[103] = "MsgAccountLoginReq"] = 103;
        values[valuesById[104] = "MsgAccountLoginResp"] = 104;
        values[valuesById[105] = "MsgSectorListReq"] = 105;
        values[valuesById[106] = "MsgSectorListResp"] = 106;
        values[valuesById[107] = "MsgPlayerLoginReq"] = 107;
        values[valuesById[108] = "MsgPlayerLoginResp"] = 108;
        values[valuesById[150] = "MsgAccountFailPush"] = 150;
        values[valuesById[152] = "MsgAccountLogoutPush"] = 152;
        values[valuesById[154] = "MsgPlayerLoginFinishPush"] = 154;
        values[valuesById[156] = "MsgPlayerInfoPush"] = 156;
        values[valuesById[158] = "MsgGameTimeSyncPush"] = 158;
        values[valuesById[160] = "MsgPlayerDayChangedPush"] = 160;
        values[valuesById[201] = "MsgTicTacToeMatchStartReq"] = 201;
        values[valuesById[202] = "MsgTicTacToeMatchStartResp"] = 202;
        values[valuesById[203] = "MsgTicTacToeMatchCancelReq"] = 203;
        values[valuesById[204] = "MsgTicTacToeMatchCancelResp"] = 204;
        values[valuesById[205] = "MsgTicTacToeMoveReq"] = 205;
        values[valuesById[206] = "MsgTicTacToeMoveResp"] = 206;
        values[valuesById[207] = "MsgTicTacToeResignReq"] = 207;
        values[valuesById[208] = "MsgTicTacToeResignResp"] = 208;
        values[valuesById[209] = "MsgTicTacToeDrawOfferReq"] = 209;
        values[valuesById[210] = "MsgTicTacToeDrawOfferResp"] = 210;
        values[valuesById[211] = "MsgTicTacToeDrawRespondReq"] = 211;
        values[valuesById[212] = "MsgTicTacToeDrawRespondResp"] = 212;
        values[valuesById[213] = "MsgTicTacToeRecordListReq"] = 213;
        values[valuesById[214] = "MsgTicTacToeRecordListResp"] = 214;
        values[valuesById[250] = "MsgTicTacToeMatchSuccessPush"] = 250;
        values[valuesById[252] = "MsgTicTacToeRoomSnapshotPush"] = 252;
        values[valuesById[254] = "MsgTicTacToeMovePush"] = 254;
        values[valuesById[256] = "MsgTicTacToeDrawOfferPush"] = 256;
        values[valuesById[258] = "MsgTicTacToeDrawResultPush"] = 258;
        values[valuesById[260] = "MsgTicTacToePlayerStatusPush"] = 260;
        values[valuesById[262] = "MsgTicTacToeGameOverPush"] = 262;
        values[valuesById[301] = "MsgChatSendReq"] = 301;
        values[valuesById[302] = "MsgChatSendResp"] = 302;
        values[valuesById[303] = "MsgChatHistoryReq"] = 303;
        values[valuesById[304] = "MsgChatHistoryResp"] = 304;
        values[valuesById[350] = "MsgChatMessagePush"] = 350;
        values[valuesById[352] = "MsgWorldChatHistoryPush"] = 352;
        return values;
    })();

    proto.HeartBeatReq = (function() {

        /**
         * Properties of a HeartBeatReq.
         * @memberof proto
         * @interface IHeartBeatReq
         * @property {number|Long|null} [clientTime] HeartBeatReq clientTime
         */

        /**
         * Constructs a new HeartBeatReq.
         * @memberof proto
         * @classdesc Represents a HeartBeatReq.
         * @implements IHeartBeatReq
         * @constructor
         * @param {proto.IHeartBeatReq=} [properties] Properties to set
         */
        function HeartBeatReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HeartBeatReq clientTime.
         * @member {number|Long} clientTime
         * @memberof proto.HeartBeatReq
         * @instance
         */
        HeartBeatReq.prototype.clientTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new HeartBeatReq instance using the specified properties.
         * @function create
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.IHeartBeatReq=} [properties] Properties to set
         * @returns {proto.HeartBeatReq} HeartBeatReq instance
         */
        HeartBeatReq.create = function create(properties) {
            return new HeartBeatReq(properties);
        };

        /**
         * Encodes the specified HeartBeatReq message. Does not implicitly {@link proto.HeartBeatReq.verify|verify} messages.
         * @function encode
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.IHeartBeatReq} message HeartBeatReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.clientTime != null && Object.hasOwnProperty.call(message, "clientTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.clientTime);
            return writer;
        };

        /**
         * Encodes the specified HeartBeatReq message, length delimited. Does not implicitly {@link proto.HeartBeatReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.IHeartBeatReq} message HeartBeatReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a HeartBeatReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.HeartBeatReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.HeartBeatReq} HeartBeatReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.HeartBeatReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.clientTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a HeartBeatReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.HeartBeatReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.HeartBeatReq} HeartBeatReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HeartBeatReq message.
         * @function verify
         * @memberof proto.HeartBeatReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HeartBeatReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.clientTime != null && Object.hasOwnProperty.call(message, "clientTime"))
                if (!$util.isInteger(message.clientTime) && !(message.clientTime && $util.isInteger(message.clientTime.low) && $util.isInteger(message.clientTime.high)))
                    return "clientTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a HeartBeatReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.HeartBeatReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.HeartBeatReq} HeartBeatReq
         */
        HeartBeatReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.HeartBeatReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.HeartBeatReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.HeartBeatReq();
            if (object.clientTime != null)
                if ($util.Long)
                    message.clientTime = $util.Long.fromValue(object.clientTime, false);
                else if (typeof object.clientTime === "string")
                    message.clientTime = parseInt(object.clientTime, 10);
                else if (typeof object.clientTime === "number")
                    message.clientTime = object.clientTime;
                else if (typeof object.clientTime === "object")
                    message.clientTime = new $util.LongBits(object.clientTime.low >>> 0, object.clientTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a HeartBeatReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.HeartBeatReq
         * @static
         * @param {proto.HeartBeatReq} message HeartBeatReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HeartBeatReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.clientTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.clientTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            if (message.clientTime != null && Object.hasOwnProperty.call(message, "clientTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.clientTime = typeof message.clientTime === "number" ? BigInt(message.clientTime) : $util.Long.fromBits(message.clientTime.low >>> 0, message.clientTime.high >>> 0, false).toBigInt();
                else if (typeof message.clientTime === "number")
                    object.clientTime = options.longs === String ? String(message.clientTime) : message.clientTime;
                else
                    object.clientTime = options.longs === String ? $util.Long.prototype.toString.call(message.clientTime) : options.longs === Number ? new $util.LongBits(message.clientTime.low >>> 0, message.clientTime.high >>> 0).toNumber() : message.clientTime;
            return object;
        };

        /**
         * Converts this HeartBeatReq to JSON.
         * @function toJSON
         * @memberof proto.HeartBeatReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HeartBeatReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for HeartBeatReq
         * @function getTypeUrl
         * @memberof proto.HeartBeatReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HeartBeatReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.HeartBeatReq";
        };

        return HeartBeatReq;
    })();

    proto.HeartBeatResp = (function() {

        /**
         * Properties of a HeartBeatResp.
         * @memberof proto
         * @interface IHeartBeatResp
         * @property {number|Long|null} [serverTime] HeartBeatResp serverTime
         */

        /**
         * Constructs a new HeartBeatResp.
         * @memberof proto
         * @classdesc Represents a HeartBeatResp.
         * @implements IHeartBeatResp
         * @constructor
         * @param {proto.IHeartBeatResp=} [properties] Properties to set
         */
        function HeartBeatResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HeartBeatResp serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.HeartBeatResp
         * @instance
         */
        HeartBeatResp.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new HeartBeatResp instance using the specified properties.
         * @function create
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.IHeartBeatResp=} [properties] Properties to set
         * @returns {proto.HeartBeatResp} HeartBeatResp instance
         */
        HeartBeatResp.create = function create(properties) {
            return new HeartBeatResp(properties);
        };

        /**
         * Encodes the specified HeartBeatResp message. Does not implicitly {@link proto.HeartBeatResp.verify|verify} messages.
         * @function encode
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.IHeartBeatResp} message HeartBeatResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.serverTime);
            return writer;
        };

        /**
         * Encodes the specified HeartBeatResp message, length delimited. Does not implicitly {@link proto.HeartBeatResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.IHeartBeatResp} message HeartBeatResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeartBeatResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a HeartBeatResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.HeartBeatResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.HeartBeatResp} HeartBeatResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.HeartBeatResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serverTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a HeartBeatResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.HeartBeatResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.HeartBeatResp} HeartBeatResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeartBeatResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HeartBeatResp message.
         * @function verify
         * @memberof proto.HeartBeatResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HeartBeatResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a HeartBeatResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.HeartBeatResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.HeartBeatResp} HeartBeatResp
         */
        HeartBeatResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.HeartBeatResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.HeartBeatResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.HeartBeatResp();
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a HeartBeatResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.HeartBeatResp
         * @static
         * @param {proto.HeartBeatResp} message HeartBeatResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HeartBeatResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            return object;
        };

        /**
         * Converts this HeartBeatResp to JSON.
         * @function toJSON
         * @memberof proto.HeartBeatResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HeartBeatResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for HeartBeatResp
         * @function getTypeUrl
         * @memberof proto.HeartBeatResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HeartBeatResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.HeartBeatResp";
        };

        return HeartBeatResp;
    })();

    proto.AccountLoginReq = (function() {

        /**
         * Properties of an AccountLoginReq.
         * @memberof proto
         * @interface IAccountLoginReq
         * @property {proto.LoginType|null} [loginType] AccountLoginReq loginType
         * @property {string|null} [loginName] AccountLoginReq loginName
         * @property {string|null} [token] AccountLoginReq token
         */

        /**
         * Constructs a new AccountLoginReq.
         * @memberof proto
         * @classdesc Represents an AccountLoginReq.
         * @implements IAccountLoginReq
         * @constructor
         * @param {proto.IAccountLoginReq=} [properties] Properties to set
         */
        function AccountLoginReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountLoginReq loginType.
         * @member {proto.LoginType} loginType
         * @memberof proto.AccountLoginReq
         * @instance
         */
        AccountLoginReq.prototype.loginType = 0;

        /**
         * AccountLoginReq loginName.
         * @member {string} loginName
         * @memberof proto.AccountLoginReq
         * @instance
         */
        AccountLoginReq.prototype.loginName = "";

        /**
         * AccountLoginReq token.
         * @member {string} token
         * @memberof proto.AccountLoginReq
         * @instance
         */
        AccountLoginReq.prototype.token = "";

        /**
         * Creates a new AccountLoginReq instance using the specified properties.
         * @function create
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.IAccountLoginReq=} [properties] Properties to set
         * @returns {proto.AccountLoginReq} AccountLoginReq instance
         */
        AccountLoginReq.create = function create(properties) {
            return new AccountLoginReq(properties);
        };

        /**
         * Encodes the specified AccountLoginReq message. Does not implicitly {@link proto.AccountLoginReq.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.IAccountLoginReq} message AccountLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.loginType != null && Object.hasOwnProperty.call(message, "loginType"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.loginType);
            if (message.loginName != null && Object.hasOwnProperty.call(message, "loginName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.loginName);
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.token);
            return writer;
        };

        /**
         * Encodes the specified AccountLoginReq message, length delimited. Does not implicitly {@link proto.AccountLoginReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.IAccountLoginReq} message AccountLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountLoginReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountLoginReq} AccountLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountLoginReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.loginType = reader.int32();
                        break;
                    }
                case 2: {
                        message.loginName = reader.string();
                        break;
                    }
                case 3: {
                        message.token = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountLoginReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountLoginReq} AccountLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountLoginReq message.
         * @function verify
         * @memberof proto.AccountLoginReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountLoginReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.loginType != null && Object.hasOwnProperty.call(message, "loginType"))
                switch (message.loginType) {
                default:
                    return "loginType: enum value expected";
                case 0:
                case 1:
                    break;
                }
            if (message.loginName != null && Object.hasOwnProperty.call(message, "loginName"))
                if (!$util.isString(message.loginName))
                    return "loginName: string expected";
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                if (!$util.isString(message.token))
                    return "token: string expected";
            return null;
        };

        /**
         * Creates an AccountLoginReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountLoginReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountLoginReq} AccountLoginReq
         */
        AccountLoginReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountLoginReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountLoginReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountLoginReq();
            switch (object.loginType) {
            default:
                if (typeof object.loginType === "number") {
                    message.loginType = object.loginType;
                    break;
                }
                break;
            case "LoginUnknown":
            case 0:
                message.loginType = 0;
                break;
            case "LoginDebug":
            case 1:
                message.loginType = 1;
                break;
            }
            if (object.loginName != null)
                message.loginName = String(object.loginName);
            if (object.token != null)
                message.token = String(object.token);
            return message;
        };

        /**
         * Creates a plain object from an AccountLoginReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountLoginReq
         * @static
         * @param {proto.AccountLoginReq} message AccountLoginReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountLoginReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.loginType = options.enums === String ? "LoginUnknown" : 0;
                object.loginName = "";
                object.token = "";
            }
            if (message.loginType != null && Object.hasOwnProperty.call(message, "loginType"))
                object.loginType = options.enums === String ? $root.proto.LoginType[message.loginType] === undefined ? message.loginType : $root.proto.LoginType[message.loginType] : message.loginType;
            if (message.loginName != null && Object.hasOwnProperty.call(message, "loginName"))
                object.loginName = message.loginName;
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                object.token = message.token;
            return object;
        };

        /**
         * Converts this AccountLoginReq to JSON.
         * @function toJSON
         * @memberof proto.AccountLoginReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountLoginReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountLoginReq
         * @function getTypeUrl
         * @memberof proto.AccountLoginReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountLoginReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountLoginReq";
        };

        return AccountLoginReq;
    })();

    proto.AccountLoginResp = (function() {

        /**
         * Properties of an AccountLoginResp.
         * @memberof proto
         * @interface IAccountLoginResp
         * @property {proto.ErrorCode|null} [code] AccountLoginResp code
         * @property {string|null} [accountId] AccountLoginResp accountId
         * @property {proto.ISectorInfo|null} [defaultSector] AccountLoginResp defaultSector
         */

        /**
         * Constructs a new AccountLoginResp.
         * @memberof proto
         * @classdesc Represents an AccountLoginResp.
         * @implements IAccountLoginResp
         * @constructor
         * @param {proto.IAccountLoginResp=} [properties] Properties to set
         */
        function AccountLoginResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountLoginResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.AccountLoginResp
         * @instance
         */
        AccountLoginResp.prototype.code = 0;

        /**
         * AccountLoginResp accountId.
         * @member {string} accountId
         * @memberof proto.AccountLoginResp
         * @instance
         */
        AccountLoginResp.prototype.accountId = "";

        /**
         * AccountLoginResp defaultSector.
         * @member {proto.ISectorInfo|null|undefined} defaultSector
         * @memberof proto.AccountLoginResp
         * @instance
         */
        AccountLoginResp.prototype.defaultSector = null;

        /**
         * Creates a new AccountLoginResp instance using the specified properties.
         * @function create
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.IAccountLoginResp=} [properties] Properties to set
         * @returns {proto.AccountLoginResp} AccountLoginResp instance
         */
        AccountLoginResp.create = function create(properties) {
            return new AccountLoginResp(properties);
        };

        /**
         * Encodes the specified AccountLoginResp message. Does not implicitly {@link proto.AccountLoginResp.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.IAccountLoginResp} message AccountLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.accountId != null && Object.hasOwnProperty.call(message, "accountId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.accountId);
            if (message.defaultSector != null && Object.hasOwnProperty.call(message, "defaultSector"))
                $root.proto.SectorInfo.encode(message.defaultSector, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified AccountLoginResp message, length delimited. Does not implicitly {@link proto.AccountLoginResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.IAccountLoginResp} message AccountLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLoginResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountLoginResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountLoginResp} AccountLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountLoginResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.accountId = reader.string();
                        break;
                    }
                case 3: {
                        message.defaultSector = $root.proto.SectorInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountLoginResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountLoginResp} AccountLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLoginResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountLoginResp message.
         * @function verify
         * @memberof proto.AccountLoginResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountLoginResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            if (message.accountId != null && Object.hasOwnProperty.call(message, "accountId"))
                if (!$util.isString(message.accountId))
                    return "accountId: string expected";
            if (message.defaultSector != null && Object.hasOwnProperty.call(message, "defaultSector")) {
                let error = $root.proto.SectorInfo.verify(message.defaultSector, long + 1);
                if (error)
                    return "defaultSector." + error;
            }
            return null;
        };

        /**
         * Creates an AccountLoginResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountLoginResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountLoginResp} AccountLoginResp
         */
        AccountLoginResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountLoginResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountLoginResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountLoginResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            if (object.accountId != null)
                message.accountId = String(object.accountId);
            if (object.defaultSector != null) {
                if (!$util.isObject(object.defaultSector))
                    throw TypeError(".proto.AccountLoginResp.defaultSector: object expected");
                message.defaultSector = $root.proto.SectorInfo.fromObject(object.defaultSector, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from an AccountLoginResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountLoginResp
         * @static
         * @param {proto.AccountLoginResp} message AccountLoginResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountLoginResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.accountId = "";
                object.defaultSector = null;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.accountId != null && Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = message.accountId;
            if (message.defaultSector != null && Object.hasOwnProperty.call(message, "defaultSector"))
                object.defaultSector = $root.proto.SectorInfo.toObject(message.defaultSector, options, q + 1);
            return object;
        };

        /**
         * Converts this AccountLoginResp to JSON.
         * @function toJSON
         * @memberof proto.AccountLoginResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountLoginResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountLoginResp
         * @function getTypeUrl
         * @memberof proto.AccountLoginResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountLoginResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountLoginResp";
        };

        return AccountLoginResp;
    })();

    proto.SectorListReq = (function() {

        /**
         * Properties of a SectorListReq.
         * @memberof proto
         * @interface ISectorListReq
         */

        /**
         * Constructs a new SectorListReq.
         * @memberof proto
         * @classdesc Represents a SectorListReq.
         * @implements ISectorListReq
         * @constructor
         * @param {proto.ISectorListReq=} [properties] Properties to set
         */
        function SectorListReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new SectorListReq instance using the specified properties.
         * @function create
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.ISectorListReq=} [properties] Properties to set
         * @returns {proto.SectorListReq} SectorListReq instance
         */
        SectorListReq.create = function create(properties) {
            return new SectorListReq(properties);
        };

        /**
         * Encodes the specified SectorListReq message. Does not implicitly {@link proto.SectorListReq.verify|verify} messages.
         * @function encode
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.ISectorListReq} message SectorListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified SectorListReq message, length delimited. Does not implicitly {@link proto.SectorListReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.ISectorListReq} message SectorListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SectorListReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.SectorListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.SectorListReq} SectorListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.SectorListReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a SectorListReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.SectorListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.SectorListReq} SectorListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SectorListReq message.
         * @function verify
         * @memberof proto.SectorListReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SectorListReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a SectorListReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.SectorListReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.SectorListReq} SectorListReq
         */
        SectorListReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.SectorListReq)
                return object;
            return new $root.proto.SectorListReq();
        };

        /**
         * Creates a plain object from a SectorListReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.SectorListReq
         * @static
         * @param {proto.SectorListReq} message SectorListReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SectorListReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this SectorListReq to JSON.
         * @function toJSON
         * @memberof proto.SectorListReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SectorListReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SectorListReq
         * @function getTypeUrl
         * @memberof proto.SectorListReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SectorListReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.SectorListReq";
        };

        return SectorListReq;
    })();

    proto.SectorListResp = (function() {

        /**
         * Properties of a SectorListResp.
         * @memberof proto
         * @interface ISectorListResp
         * @property {proto.ErrorCode|null} [code] SectorListResp code
         * @property {Array.<proto.ISectorInfo>|null} [sectors] SectorListResp sectors
         */

        /**
         * Constructs a new SectorListResp.
         * @memberof proto
         * @classdesc Represents a SectorListResp.
         * @implements ISectorListResp
         * @constructor
         * @param {proto.ISectorListResp=} [properties] Properties to set
         */
        function SectorListResp(properties) {
            this.sectors = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SectorListResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.SectorListResp
         * @instance
         */
        SectorListResp.prototype.code = 0;

        /**
         * SectorListResp sectors.
         * @member {Array.<proto.ISectorInfo>} sectors
         * @memberof proto.SectorListResp
         * @instance
         */
        SectorListResp.prototype.sectors = $util.emptyArray;

        /**
         * Creates a new SectorListResp instance using the specified properties.
         * @function create
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.ISectorListResp=} [properties] Properties to set
         * @returns {proto.SectorListResp} SectorListResp instance
         */
        SectorListResp.create = function create(properties) {
            return new SectorListResp(properties);
        };

        /**
         * Encodes the specified SectorListResp message. Does not implicitly {@link proto.SectorListResp.verify|verify} messages.
         * @function encode
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.ISectorListResp} message SectorListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.sectors != null && message.sectors.length)
                for (let i = 0; i < message.sectors.length; ++i)
                    $root.proto.SectorInfo.encode(message.sectors[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified SectorListResp message, length delimited. Does not implicitly {@link proto.SectorListResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.ISectorListResp} message SectorListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SectorListResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SectorListResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.SectorListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.SectorListResp} SectorListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.SectorListResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        if (!(message.sectors && message.sectors.length))
                            message.sectors = [];
                        message.sectors.push($root.proto.SectorInfo.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a SectorListResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.SectorListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.SectorListResp} SectorListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SectorListResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SectorListResp message.
         * @function verify
         * @memberof proto.SectorListResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SectorListResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            if (message.sectors != null && Object.hasOwnProperty.call(message, "sectors")) {
                if (!Array.isArray(message.sectors))
                    return "sectors: array expected";
                for (let i = 0; i < message.sectors.length; ++i) {
                    let error = $root.proto.SectorInfo.verify(message.sectors[i], long + 1);
                    if (error)
                        return "sectors." + error;
                }
            }
            return null;
        };

        /**
         * Creates a SectorListResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.SectorListResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.SectorListResp} SectorListResp
         */
        SectorListResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.SectorListResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.SectorListResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.SectorListResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            if (object.sectors) {
                if (!Array.isArray(object.sectors))
                    throw TypeError(".proto.SectorListResp.sectors: array expected");
                message.sectors = [];
                for (let i = 0; i < object.sectors.length; ++i) {
                    if (!$util.isObject(object.sectors[i]))
                        throw TypeError(".proto.SectorListResp.sectors: object expected");
                    message.sectors[i] = $root.proto.SectorInfo.fromObject(object.sectors[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a SectorListResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.SectorListResp
         * @static
         * @param {proto.SectorListResp} message SectorListResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SectorListResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.sectors = [];
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.sectors && message.sectors.length) {
                object.sectors = [];
                for (let j = 0; j < message.sectors.length; ++j)
                    object.sectors[j] = $root.proto.SectorInfo.toObject(message.sectors[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this SectorListResp to JSON.
         * @function toJSON
         * @memberof proto.SectorListResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SectorListResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SectorListResp
         * @function getTypeUrl
         * @memberof proto.SectorListResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SectorListResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.SectorListResp";
        };

        return SectorListResp;
    })();

    proto.PlayerLoginReq = (function() {

        /**
         * Properties of a PlayerLoginReq.
         * @memberof proto
         * @interface IPlayerLoginReq
         * @property {number|null} [sectorId] PlayerLoginReq sectorId
         */

        /**
         * Constructs a new PlayerLoginReq.
         * @memberof proto
         * @classdesc Represents a PlayerLoginReq.
         * @implements IPlayerLoginReq
         * @constructor
         * @param {proto.IPlayerLoginReq=} [properties] Properties to set
         */
        function PlayerLoginReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerLoginReq sectorId.
         * @member {number} sectorId
         * @memberof proto.PlayerLoginReq
         * @instance
         */
        PlayerLoginReq.prototype.sectorId = 0;

        /**
         * Creates a new PlayerLoginReq instance using the specified properties.
         * @function create
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.IPlayerLoginReq=} [properties] Properties to set
         * @returns {proto.PlayerLoginReq} PlayerLoginReq instance
         */
        PlayerLoginReq.create = function create(properties) {
            return new PlayerLoginReq(properties);
        };

        /**
         * Encodes the specified PlayerLoginReq message. Does not implicitly {@link proto.PlayerLoginReq.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.IPlayerLoginReq} message PlayerLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.sectorId);
            return writer;
        };

        /**
         * Encodes the specified PlayerLoginReq message, length delimited. Does not implicitly {@link proto.PlayerLoginReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.IPlayerLoginReq} message PlayerLoginReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerLoginReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerLoginReq} PlayerLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerLoginReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sectorId = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerLoginReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerLoginReq} PlayerLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerLoginReq message.
         * @function verify
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerLoginReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            return null;
        };

        /**
         * Creates a PlayerLoginReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerLoginReq} PlayerLoginReq
         */
        PlayerLoginReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerLoginReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerLoginReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerLoginReq();
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            return message;
        };

        /**
         * Creates a plain object from a PlayerLoginReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {proto.PlayerLoginReq} message PlayerLoginReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerLoginReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.sectorId = 0;
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            return object;
        };

        /**
         * Converts this PlayerLoginReq to JSON.
         * @function toJSON
         * @memberof proto.PlayerLoginReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerLoginReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerLoginReq
         * @function getTypeUrl
         * @memberof proto.PlayerLoginReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerLoginReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerLoginReq";
        };

        return PlayerLoginReq;
    })();

    proto.PlayerLoginResp = (function() {

        /**
         * Properties of a PlayerLoginResp.
         * @memberof proto
         * @interface IPlayerLoginResp
         * @property {proto.ErrorCode|null} [code] PlayerLoginResp code
         * @property {proto.IPlayerBrief|null} [player] PlayerLoginResp player
         * @property {number|null} [sectorId] PlayerLoginResp sectorId
         * @property {number|Long|null} [serverTime] PlayerLoginResp serverTime
         */

        /**
         * Constructs a new PlayerLoginResp.
         * @memberof proto
         * @classdesc Represents a PlayerLoginResp.
         * @implements IPlayerLoginResp
         * @constructor
         * @param {proto.IPlayerLoginResp=} [properties] Properties to set
         */
        function PlayerLoginResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerLoginResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.code = 0;

        /**
         * PlayerLoginResp player.
         * @member {proto.IPlayerBrief|null|undefined} player
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.player = null;

        /**
         * PlayerLoginResp sectorId.
         * @member {number} sectorId
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.sectorId = 0;

        /**
         * PlayerLoginResp serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.PlayerLoginResp
         * @instance
         */
        PlayerLoginResp.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new PlayerLoginResp instance using the specified properties.
         * @function create
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.IPlayerLoginResp=} [properties] Properties to set
         * @returns {proto.PlayerLoginResp} PlayerLoginResp instance
         */
        PlayerLoginResp.create = function create(properties) {
            return new PlayerLoginResp(properties);
        };

        /**
         * Encodes the specified PlayerLoginResp message. Does not implicitly {@link proto.PlayerLoginResp.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.IPlayerLoginResp} message PlayerLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                $root.proto.PlayerBrief.encode(message.player, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.sectorId);
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.serverTime);
            return writer;
        };

        /**
         * Encodes the specified PlayerLoginResp message, length delimited. Does not implicitly {@link proto.PlayerLoginResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.IPlayerLoginResp} message PlayerLoginResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerLoginResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerLoginResp} PlayerLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerLoginResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.player = $root.proto.PlayerBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.sectorId = reader.int32();
                        break;
                    }
                case 4: {
                        message.serverTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerLoginResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerLoginResp} PlayerLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerLoginResp message.
         * @function verify
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerLoginResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                let error = $root.proto.PlayerBrief.verify(message.player, long + 1);
                if (error)
                    return "player." + error;
            }
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                if (!$util.isInteger(message.sectorId))
                    return "sectorId: integer expected";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a PlayerLoginResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerLoginResp} PlayerLoginResp
         */
        PlayerLoginResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerLoginResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerLoginResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerLoginResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            if (object.player != null) {
                if (!$util.isObject(object.player))
                    throw TypeError(".proto.PlayerLoginResp.player: object expected");
                message.player = $root.proto.PlayerBrief.fromObject(object.player, long + 1);
            }
            if (object.sectorId != null)
                message.sectorId = object.sectorId | 0;
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a PlayerLoginResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {proto.PlayerLoginResp} message PlayerLoginResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerLoginResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.player = null;
                object.sectorId = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                object.player = $root.proto.PlayerBrief.toObject(message.player, options, q + 1);
            if (message.sectorId != null && Object.hasOwnProperty.call(message, "sectorId"))
                object.sectorId = message.sectorId;
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            return object;
        };

        /**
         * Converts this PlayerLoginResp to JSON.
         * @function toJSON
         * @memberof proto.PlayerLoginResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerLoginResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerLoginResp
         * @function getTypeUrl
         * @memberof proto.PlayerLoginResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerLoginResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerLoginResp";
        };

        return PlayerLoginResp;
    })();

    proto.GameTimeSyncPush = (function() {

        /**
         * Properties of a GameTimeSyncPush.
         * @memberof proto
         * @interface IGameTimeSyncPush
         * @property {number|Long|null} [serverTime] GameTimeSyncPush serverTime
         */

        /**
         * Constructs a new GameTimeSyncPush.
         * @memberof proto
         * @classdesc Represents a GameTimeSyncPush.
         * @implements IGameTimeSyncPush
         * @constructor
         * @param {proto.IGameTimeSyncPush=} [properties] Properties to set
         */
        function GameTimeSyncPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GameTimeSyncPush serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.GameTimeSyncPush
         * @instance
         */
        GameTimeSyncPush.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GameTimeSyncPush instance using the specified properties.
         * @function create
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.IGameTimeSyncPush=} [properties] Properties to set
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush instance
         */
        GameTimeSyncPush.create = function create(properties) {
            return new GameTimeSyncPush(properties);
        };

        /**
         * Encodes the specified GameTimeSyncPush message. Does not implicitly {@link proto.GameTimeSyncPush.verify|verify} messages.
         * @function encode
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.IGameTimeSyncPush} message GameTimeSyncPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameTimeSyncPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.serverTime);
            return writer;
        };

        /**
         * Encodes the specified GameTimeSyncPush message, length delimited. Does not implicitly {@link proto.GameTimeSyncPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.IGameTimeSyncPush} message GameTimeSyncPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameTimeSyncPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GameTimeSyncPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameTimeSyncPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.GameTimeSyncPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serverTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a GameTimeSyncPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameTimeSyncPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GameTimeSyncPush message.
         * @function verify
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GameTimeSyncPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            return null;
        };

        /**
         * Creates a GameTimeSyncPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.GameTimeSyncPush} GameTimeSyncPush
         */
        GameTimeSyncPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.GameTimeSyncPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.GameTimeSyncPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.GameTimeSyncPush();
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GameTimeSyncPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {proto.GameTimeSyncPush} message GameTimeSyncPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GameTimeSyncPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            return object;
        };

        /**
         * Converts this GameTimeSyncPush to JSON.
         * @function toJSON
         * @memberof proto.GameTimeSyncPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GameTimeSyncPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GameTimeSyncPush
         * @function getTypeUrl
         * @memberof proto.GameTimeSyncPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GameTimeSyncPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.GameTimeSyncPush";
        };

        return GameTimeSyncPush;
    })();

    proto.AccountFailPush = (function() {

        /**
         * Properties of an AccountFailPush.
         * @memberof proto
         * @interface IAccountFailPush
         * @property {proto.ErrorCode|null} [code] AccountFailPush code
         * @property {string|null} [message] AccountFailPush message
         */

        /**
         * Constructs a new AccountFailPush.
         * @memberof proto
         * @classdesc Represents an AccountFailPush.
         * @implements IAccountFailPush
         * @constructor
         * @param {proto.IAccountFailPush=} [properties] Properties to set
         */
        function AccountFailPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountFailPush code.
         * @member {proto.ErrorCode} code
         * @memberof proto.AccountFailPush
         * @instance
         */
        AccountFailPush.prototype.code = 0;

        /**
         * AccountFailPush message.
         * @member {string} message
         * @memberof proto.AccountFailPush
         * @instance
         */
        AccountFailPush.prototype.message = "";

        /**
         * Creates a new AccountFailPush instance using the specified properties.
         * @function create
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.IAccountFailPush=} [properties] Properties to set
         * @returns {proto.AccountFailPush} AccountFailPush instance
         */
        AccountFailPush.create = function create(properties) {
            return new AccountFailPush(properties);
        };

        /**
         * Encodes the specified AccountFailPush message. Does not implicitly {@link proto.AccountFailPush.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.IAccountFailPush} message AccountFailPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountFailPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            return writer;
        };

        /**
         * Encodes the specified AccountFailPush message, length delimited. Does not implicitly {@link proto.AccountFailPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.IAccountFailPush} message AccountFailPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountFailPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountFailPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountFailPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountFailPush} AccountFailPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountFailPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountFailPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountFailPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountFailPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountFailPush} AccountFailPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountFailPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountFailPush message.
         * @function verify
         * @memberof proto.AccountFailPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountFailPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            return null;
        };

        /**
         * Creates an AccountFailPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountFailPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountFailPush} AccountFailPush
         */
        AccountFailPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountFailPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountFailPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountFailPush();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            if (object.message != null)
                message.message = String(object.message);
            return message;
        };

        /**
         * Creates a plain object from an AccountFailPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountFailPush
         * @static
         * @param {proto.AccountFailPush} message AccountFailPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountFailPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "ErrOk" : 0;
                object.message = "";
            }
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                object.message = message.message;
            return object;
        };

        /**
         * Converts this AccountFailPush to JSON.
         * @function toJSON
         * @memberof proto.AccountFailPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountFailPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountFailPush
         * @function getTypeUrl
         * @memberof proto.AccountFailPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountFailPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountFailPush";
        };

        return AccountFailPush;
    })();

    proto.AccountLogoutPush = (function() {

        /**
         * Properties of an AccountLogoutPush.
         * @memberof proto
         * @interface IAccountLogoutPush
         * @property {proto.LogoutReason|null} [reason] AccountLogoutPush reason
         * @property {string|null} [message] AccountLogoutPush message
         */

        /**
         * Constructs a new AccountLogoutPush.
         * @memberof proto
         * @classdesc Represents an AccountLogoutPush.
         * @implements IAccountLogoutPush
         * @constructor
         * @param {proto.IAccountLogoutPush=} [properties] Properties to set
         */
        function AccountLogoutPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AccountLogoutPush reason.
         * @member {proto.LogoutReason} reason
         * @memberof proto.AccountLogoutPush
         * @instance
         */
        AccountLogoutPush.prototype.reason = 0;

        /**
         * AccountLogoutPush message.
         * @member {string} message
         * @memberof proto.AccountLogoutPush
         * @instance
         */
        AccountLogoutPush.prototype.message = "";

        /**
         * Creates a new AccountLogoutPush instance using the specified properties.
         * @function create
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.IAccountLogoutPush=} [properties] Properties to set
         * @returns {proto.AccountLogoutPush} AccountLogoutPush instance
         */
        AccountLogoutPush.create = function create(properties) {
            return new AccountLogoutPush(properties);
        };

        /**
         * Encodes the specified AccountLogoutPush message. Does not implicitly {@link proto.AccountLogoutPush.verify|verify} messages.
         * @function encode
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.IAccountLogoutPush} message AccountLogoutPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLogoutPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.reason);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            return writer;
        };

        /**
         * Encodes the specified AccountLogoutPush message, length delimited. Does not implicitly {@link proto.AccountLogoutPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.IAccountLogoutPush} message AccountLogoutPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AccountLogoutPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes an AccountLogoutPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.AccountLogoutPush} AccountLogoutPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLogoutPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.AccountLogoutPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.reason = reader.int32();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes an AccountLogoutPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.AccountLogoutPush} AccountLogoutPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AccountLogoutPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AccountLogoutPush message.
         * @function verify
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AccountLogoutPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                switch (message.reason) {
                default:
                    return "reason: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            return null;
        };

        /**
         * Creates an AccountLogoutPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.AccountLogoutPush} AccountLogoutPush
         */
        AccountLogoutPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.AccountLogoutPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.AccountLogoutPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.AccountLogoutPush();
            switch (object.reason) {
            default:
                if (typeof object.reason === "number") {
                    message.reason = object.reason;
                    break;
                }
                break;
            case "LogoutNormal":
            case 0:
                message.reason = 0;
                break;
            case "LogoutOtherLogin":
            case 1:
                message.reason = 1;
                break;
            case "LogoutServerShutdown":
            case 2:
                message.reason = 2;
                break;
            case "LogoutTimeout":
            case 3:
                message.reason = 3;
                break;
            }
            if (object.message != null)
                message.message = String(object.message);
            return message;
        };

        /**
         * Creates a plain object from an AccountLogoutPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {proto.AccountLogoutPush} message AccountLogoutPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AccountLogoutPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.reason = options.enums === String ? "LogoutNormal" : 0;
                object.message = "";
            }
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                object.reason = options.enums === String ? $root.proto.LogoutReason[message.reason] === undefined ? message.reason : $root.proto.LogoutReason[message.reason] : message.reason;
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                object.message = message.message;
            return object;
        };

        /**
         * Converts this AccountLogoutPush to JSON.
         * @function toJSON
         * @memberof proto.AccountLogoutPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AccountLogoutPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AccountLogoutPush
         * @function getTypeUrl
         * @memberof proto.AccountLogoutPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AccountLogoutPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.AccountLogoutPush";
        };

        return AccountLogoutPush;
    })();

    proto.PlayerLoginFinishPush = (function() {

        /**
         * Properties of a PlayerLoginFinishPush.
         * @memberof proto
         * @interface IPlayerLoginFinishPush
         * @property {number|Long|null} [playerId] PlayerLoginFinishPush playerId
         * @property {boolean|null} [inRoom] PlayerLoginFinishPush inRoom
         * @property {number|Long|null} [roomId] PlayerLoginFinishPush roomId
         * @property {proto.GameType|null} [gameType] PlayerLoginFinishPush gameType
         */

        /**
         * Constructs a new PlayerLoginFinishPush.
         * @memberof proto
         * @classdesc Represents a PlayerLoginFinishPush.
         * @implements IPlayerLoginFinishPush
         * @constructor
         * @param {proto.IPlayerLoginFinishPush=} [properties] Properties to set
         */
        function PlayerLoginFinishPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerLoginFinishPush playerId.
         * @member {number|Long} playerId
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         */
        PlayerLoginFinishPush.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerLoginFinishPush inRoom.
         * @member {boolean} inRoom
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         */
        PlayerLoginFinishPush.prototype.inRoom = false;

        /**
         * PlayerLoginFinishPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         */
        PlayerLoginFinishPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerLoginFinishPush gameType.
         * @member {proto.GameType} gameType
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         */
        PlayerLoginFinishPush.prototype.gameType = 0;

        /**
         * Creates a new PlayerLoginFinishPush instance using the specified properties.
         * @function create
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.IPlayerLoginFinishPush=} [properties] Properties to set
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush instance
         */
        PlayerLoginFinishPush.create = function create(properties) {
            return new PlayerLoginFinishPush(properties);
        };

        /**
         * Encodes the specified PlayerLoginFinishPush message. Does not implicitly {@link proto.PlayerLoginFinishPush.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.IPlayerLoginFinishPush} message PlayerLoginFinishPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginFinishPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.playerId);
            if (message.inRoom != null && Object.hasOwnProperty.call(message, "inRoom"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.inRoom);
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.roomId);
            if (message.gameType != null && Object.hasOwnProperty.call(message, "gameType"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.gameType);
            return writer;
        };

        /**
         * Encodes the specified PlayerLoginFinishPush message, length delimited. Does not implicitly {@link proto.PlayerLoginFinishPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.IPlayerLoginFinishPush} message PlayerLoginFinishPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerLoginFinishPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerLoginFinishPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginFinishPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerLoginFinishPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 2: {
                        message.inRoom = reader.bool();
                        break;
                    }
                case 3: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 4: {
                        message.gameType = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerLoginFinishPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerLoginFinishPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerLoginFinishPush message.
         * @function verify
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerLoginFinishPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.inRoom != null && Object.hasOwnProperty.call(message, "inRoom"))
                if (typeof message.inRoom !== "boolean")
                    return "inRoom: boolean expected";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.gameType != null && Object.hasOwnProperty.call(message, "gameType"))
                switch (message.gameType) {
                default:
                    return "gameType: enum value expected";
                case 0:
                case 1:
                    break;
                }
            return null;
        };

        /**
         * Creates a PlayerLoginFinishPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerLoginFinishPush} PlayerLoginFinishPush
         */
        PlayerLoginFinishPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerLoginFinishPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerLoginFinishPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerLoginFinishPush();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.inRoom != null)
                message.inRoom = Boolean(object.inRoom);
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            switch (object.gameType) {
            default:
                if (typeof object.gameType === "number") {
                    message.gameType = object.gameType;
                    break;
                }
                break;
            case "GameUnknown":
            case 0:
                message.gameType = 0;
                break;
            case "GameTicTacToe":
            case 1:
                message.gameType = 1;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a PlayerLoginFinishPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {proto.PlayerLoginFinishPush} message PlayerLoginFinishPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerLoginFinishPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.inRoom = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.gameType = options.enums === String ? "GameUnknown" : 0;
            }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.inRoom != null && Object.hasOwnProperty.call(message, "inRoom"))
                object.inRoom = message.inRoom;
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.gameType != null && Object.hasOwnProperty.call(message, "gameType"))
                object.gameType = options.enums === String ? $root.proto.GameType[message.gameType] === undefined ? message.gameType : $root.proto.GameType[message.gameType] : message.gameType;
            return object;
        };

        /**
         * Converts this PlayerLoginFinishPush to JSON.
         * @function toJSON
         * @memberof proto.PlayerLoginFinishPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerLoginFinishPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerLoginFinishPush
         * @function getTypeUrl
         * @memberof proto.PlayerLoginFinishPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerLoginFinishPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerLoginFinishPush";
        };

        return PlayerLoginFinishPush;
    })();

    proto.PlayerDayChangedPush = (function() {

        /**
         * Properties of a PlayerDayChangedPush.
         * @memberof proto
         * @interface IPlayerDayChangedPush
         * @property {number|Long|null} [serverTime] PlayerDayChangedPush serverTime
         * @property {proto.IPlayerBrief|null} [player] PlayerDayChangedPush player
         */

        /**
         * Constructs a new PlayerDayChangedPush.
         * @memberof proto
         * @classdesc Represents a PlayerDayChangedPush.
         * @implements IPlayerDayChangedPush
         * @constructor
         * @param {proto.IPlayerDayChangedPush=} [properties] Properties to set
         */
        function PlayerDayChangedPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerDayChangedPush serverTime.
         * @member {number|Long} serverTime
         * @memberof proto.PlayerDayChangedPush
         * @instance
         */
        PlayerDayChangedPush.prototype.serverTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerDayChangedPush player.
         * @member {proto.IPlayerBrief|null|undefined} player
         * @memberof proto.PlayerDayChangedPush
         * @instance
         */
        PlayerDayChangedPush.prototype.player = null;

        /**
         * Creates a new PlayerDayChangedPush instance using the specified properties.
         * @function create
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.IPlayerDayChangedPush=} [properties] Properties to set
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush instance
         */
        PlayerDayChangedPush.create = function create(properties) {
            return new PlayerDayChangedPush(properties);
        };

        /**
         * Encodes the specified PlayerDayChangedPush message. Does not implicitly {@link proto.PlayerDayChangedPush.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.IPlayerDayChangedPush} message PlayerDayChangedPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerDayChangedPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.serverTime);
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                $root.proto.PlayerBrief.encode(message.player, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified PlayerDayChangedPush message, length delimited. Does not implicitly {@link proto.PlayerDayChangedPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.IPlayerDayChangedPush} message PlayerDayChangedPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerDayChangedPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerDayChangedPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerDayChangedPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerDayChangedPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serverTime = reader.int64();
                        break;
                    }
                case 2: {
                        message.player = $root.proto.PlayerBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerDayChangedPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerDayChangedPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerDayChangedPush message.
         * @function verify
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerDayChangedPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (!$util.isInteger(message.serverTime) && !(message.serverTime && $util.isInteger(message.serverTime.low) && $util.isInteger(message.serverTime.high)))
                    return "serverTime: integer|Long expected";
            if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                let error = $root.proto.PlayerBrief.verify(message.player, long + 1);
                if (error)
                    return "player." + error;
            }
            return null;
        };

        /**
         * Creates a PlayerDayChangedPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerDayChangedPush} PlayerDayChangedPush
         */
        PlayerDayChangedPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerDayChangedPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerDayChangedPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerDayChangedPush();
            if (object.serverTime != null)
                if ($util.Long)
                    message.serverTime = $util.Long.fromValue(object.serverTime, false);
                else if (typeof object.serverTime === "string")
                    message.serverTime = parseInt(object.serverTime, 10);
                else if (typeof object.serverTime === "number")
                    message.serverTime = object.serverTime;
                else if (typeof object.serverTime === "object")
                    message.serverTime = new $util.LongBits(object.serverTime.low >>> 0, object.serverTime.high >>> 0).toNumber();
            if (object.player != null) {
                if (!$util.isObject(object.player))
                    throw TypeError(".proto.PlayerDayChangedPush.player: object expected");
                message.player = $root.proto.PlayerBrief.fromObject(object.player, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a PlayerDayChangedPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {proto.PlayerDayChangedPush} message PlayerDayChangedPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerDayChangedPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.serverTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.serverTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.player = null;
            }
            if (message.serverTime != null && Object.hasOwnProperty.call(message, "serverTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.serverTime = typeof message.serverTime === "number" ? BigInt(message.serverTime) : $util.Long.fromBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0, false).toBigInt();
                else if (typeof message.serverTime === "number")
                    object.serverTime = options.longs === String ? String(message.serverTime) : message.serverTime;
                else
                    object.serverTime = options.longs === String ? $util.Long.prototype.toString.call(message.serverTime) : options.longs === Number ? new $util.LongBits(message.serverTime.low >>> 0, message.serverTime.high >>> 0).toNumber() : message.serverTime;
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                object.player = $root.proto.PlayerBrief.toObject(message.player, options, q + 1);
            return object;
        };

        /**
         * Converts this PlayerDayChangedPush to JSON.
         * @function toJSON
         * @memberof proto.PlayerDayChangedPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerDayChangedPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerDayChangedPush
         * @function getTypeUrl
         * @memberof proto.PlayerDayChangedPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerDayChangedPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerDayChangedPush";
        };

        return PlayerDayChangedPush;
    })();

    proto.PlayerInfoPush = (function() {

        /**
         * Properties of a PlayerInfoPush.
         * @memberof proto
         * @interface IPlayerInfoPush
         * @property {proto.IPlayerBrief|null} [player] PlayerInfoPush player
         */

        /**
         * Constructs a new PlayerInfoPush.
         * @memberof proto
         * @classdesc Represents a PlayerInfoPush.
         * @implements IPlayerInfoPush
         * @constructor
         * @param {proto.IPlayerInfoPush=} [properties] Properties to set
         */
        function PlayerInfoPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerInfoPush player.
         * @member {proto.IPlayerBrief|null|undefined} player
         * @memberof proto.PlayerInfoPush
         * @instance
         */
        PlayerInfoPush.prototype.player = null;

        /**
         * Creates a new PlayerInfoPush instance using the specified properties.
         * @function create
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.IPlayerInfoPush=} [properties] Properties to set
         * @returns {proto.PlayerInfoPush} PlayerInfoPush instance
         */
        PlayerInfoPush.create = function create(properties) {
            return new PlayerInfoPush(properties);
        };

        /**
         * Encodes the specified PlayerInfoPush message. Does not implicitly {@link proto.PlayerInfoPush.verify|verify} messages.
         * @function encode
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.IPlayerInfoPush} message PlayerInfoPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerInfoPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                $root.proto.PlayerBrief.encode(message.player, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified PlayerInfoPush message, length delimited. Does not implicitly {@link proto.PlayerInfoPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.IPlayerInfoPush} message PlayerInfoPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerInfoPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PlayerInfoPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.PlayerInfoPush} PlayerInfoPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerInfoPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.PlayerInfoPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.player = $root.proto.PlayerBrief.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a PlayerInfoPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.PlayerInfoPush} PlayerInfoPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerInfoPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerInfoPush message.
         * @function verify
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerInfoPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                let error = $root.proto.PlayerBrief.verify(message.player, long + 1);
                if (error)
                    return "player." + error;
            }
            return null;
        };

        /**
         * Creates a PlayerInfoPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.PlayerInfoPush} PlayerInfoPush
         */
        PlayerInfoPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.PlayerInfoPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.PlayerInfoPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.PlayerInfoPush();
            if (object.player != null) {
                if (!$util.isObject(object.player))
                    throw TypeError(".proto.PlayerInfoPush.player: object expected");
                message.player = $root.proto.PlayerBrief.fromObject(object.player, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a PlayerInfoPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {proto.PlayerInfoPush} message PlayerInfoPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerInfoPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.player = null;
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                object.player = $root.proto.PlayerBrief.toObject(message.player, options, q + 1);
            return object;
        };

        /**
         * Converts this PlayerInfoPush to JSON.
         * @function toJSON
         * @memberof proto.PlayerInfoPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerInfoPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerInfoPush
         * @function getTypeUrl
         * @memberof proto.PlayerInfoPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerInfoPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.PlayerInfoPush";
        };

        return PlayerInfoPush;
    })();

    /**
     * LogoutReason enum.
     * @name proto.LogoutReason
     * @enum {number}
     * @property {number} LogoutNormal=0 LogoutNormal value
     * @property {number} LogoutOtherLogin=1 LogoutOtherLogin value
     * @property {number} LogoutServerShutdown=2 LogoutServerShutdown value
     * @property {number} LogoutTimeout=3 LogoutTimeout value
     */
    proto.LogoutReason = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "LogoutNormal"] = 0;
        values[valuesById[1] = "LogoutOtherLogin"] = 1;
        values[valuesById[2] = "LogoutServerShutdown"] = 2;
        values[valuesById[3] = "LogoutTimeout"] = 3;
        return values;
    })();

    proto.TicTacToeMatchStartReq = (function() {

        /**
         * Properties of a TicTacToeMatchStartReq.
         * @memberof proto
         * @interface ITicTacToeMatchStartReq
         */

        /**
         * Constructs a new TicTacToeMatchStartReq.
         * @memberof proto
         * @classdesc Represents a TicTacToeMatchStartReq.
         * @implements ITicTacToeMatchStartReq
         * @constructor
         * @param {proto.ITicTacToeMatchStartReq=} [properties] Properties to set
         */
        function TicTacToeMatchStartReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new TicTacToeMatchStartReq instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {proto.ITicTacToeMatchStartReq=} [properties] Properties to set
         * @returns {proto.TicTacToeMatchStartReq} TicTacToeMatchStartReq instance
         */
        TicTacToeMatchStartReq.create = function create(properties) {
            return new TicTacToeMatchStartReq(properties);
        };

        /**
         * Encodes the specified TicTacToeMatchStartReq message. Does not implicitly {@link proto.TicTacToeMatchStartReq.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {proto.ITicTacToeMatchStartReq} message TicTacToeMatchStartReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchStartReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMatchStartReq message, length delimited. Does not implicitly {@link proto.TicTacToeMatchStartReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {proto.ITicTacToeMatchStartReq} message TicTacToeMatchStartReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchStartReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMatchStartReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMatchStartReq} TicTacToeMatchStartReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchStartReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMatchStartReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMatchStartReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMatchStartReq} TicTacToeMatchStartReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchStartReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMatchStartReq message.
         * @function verify
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMatchStartReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a TicTacToeMatchStartReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMatchStartReq} TicTacToeMatchStartReq
         */
        TicTacToeMatchStartReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMatchStartReq)
                return object;
            return new $root.proto.TicTacToeMatchStartReq();
        };

        /**
         * Creates a plain object from a TicTacToeMatchStartReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {proto.TicTacToeMatchStartReq} message TicTacToeMatchStartReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMatchStartReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this TicTacToeMatchStartReq to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMatchStartReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMatchStartReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMatchStartReq
         * @function getTypeUrl
         * @memberof proto.TicTacToeMatchStartReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMatchStartReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMatchStartReq";
        };

        return TicTacToeMatchStartReq;
    })();

    proto.TicTacToeMatchStartResp = (function() {

        /**
         * Properties of a TicTacToeMatchStartResp.
         * @memberof proto
         * @interface ITicTacToeMatchStartResp
         * @property {proto.ErrorCode|null} [code] TicTacToeMatchStartResp code
         */

        /**
         * Constructs a new TicTacToeMatchStartResp.
         * @memberof proto
         * @classdesc Represents a TicTacToeMatchStartResp.
         * @implements ITicTacToeMatchStartResp
         * @constructor
         * @param {proto.ITicTacToeMatchStartResp=} [properties] Properties to set
         */
        function TicTacToeMatchStartResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeMatchStartResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.TicTacToeMatchStartResp
         * @instance
         */
        TicTacToeMatchStartResp.prototype.code = 0;

        /**
         * Creates a new TicTacToeMatchStartResp instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {proto.ITicTacToeMatchStartResp=} [properties] Properties to set
         * @returns {proto.TicTacToeMatchStartResp} TicTacToeMatchStartResp instance
         */
        TicTacToeMatchStartResp.create = function create(properties) {
            return new TicTacToeMatchStartResp(properties);
        };

        /**
         * Encodes the specified TicTacToeMatchStartResp message. Does not implicitly {@link proto.TicTacToeMatchStartResp.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {proto.ITicTacToeMatchStartResp} message TicTacToeMatchStartResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchStartResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMatchStartResp message, length delimited. Does not implicitly {@link proto.TicTacToeMatchStartResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {proto.ITicTacToeMatchStartResp} message TicTacToeMatchStartResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchStartResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMatchStartResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMatchStartResp} TicTacToeMatchStartResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchStartResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMatchStartResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMatchStartResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMatchStartResp} TicTacToeMatchStartResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchStartResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMatchStartResp message.
         * @function verify
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMatchStartResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeMatchStartResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMatchStartResp} TicTacToeMatchStartResp
         */
        TicTacToeMatchStartResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMatchStartResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeMatchStartResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeMatchStartResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeMatchStartResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {proto.TicTacToeMatchStartResp} message TicTacToeMatchStartResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMatchStartResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this TicTacToeMatchStartResp to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMatchStartResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMatchStartResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMatchStartResp
         * @function getTypeUrl
         * @memberof proto.TicTacToeMatchStartResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMatchStartResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMatchStartResp";
        };

        return TicTacToeMatchStartResp;
    })();

    proto.TicTacToeMatchCancelReq = (function() {

        /**
         * Properties of a TicTacToeMatchCancelReq.
         * @memberof proto
         * @interface ITicTacToeMatchCancelReq
         */

        /**
         * Constructs a new TicTacToeMatchCancelReq.
         * @memberof proto
         * @classdesc Represents a TicTacToeMatchCancelReq.
         * @implements ITicTacToeMatchCancelReq
         * @constructor
         * @param {proto.ITicTacToeMatchCancelReq=} [properties] Properties to set
         */
        function TicTacToeMatchCancelReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new TicTacToeMatchCancelReq instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {proto.ITicTacToeMatchCancelReq=} [properties] Properties to set
         * @returns {proto.TicTacToeMatchCancelReq} TicTacToeMatchCancelReq instance
         */
        TicTacToeMatchCancelReq.create = function create(properties) {
            return new TicTacToeMatchCancelReq(properties);
        };

        /**
         * Encodes the specified TicTacToeMatchCancelReq message. Does not implicitly {@link proto.TicTacToeMatchCancelReq.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {proto.ITicTacToeMatchCancelReq} message TicTacToeMatchCancelReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchCancelReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMatchCancelReq message, length delimited. Does not implicitly {@link proto.TicTacToeMatchCancelReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {proto.ITicTacToeMatchCancelReq} message TicTacToeMatchCancelReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchCancelReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMatchCancelReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMatchCancelReq} TicTacToeMatchCancelReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchCancelReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMatchCancelReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMatchCancelReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMatchCancelReq} TicTacToeMatchCancelReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchCancelReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMatchCancelReq message.
         * @function verify
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMatchCancelReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a TicTacToeMatchCancelReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMatchCancelReq} TicTacToeMatchCancelReq
         */
        TicTacToeMatchCancelReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMatchCancelReq)
                return object;
            return new $root.proto.TicTacToeMatchCancelReq();
        };

        /**
         * Creates a plain object from a TicTacToeMatchCancelReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {proto.TicTacToeMatchCancelReq} message TicTacToeMatchCancelReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMatchCancelReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this TicTacToeMatchCancelReq to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMatchCancelReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMatchCancelReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMatchCancelReq
         * @function getTypeUrl
         * @memberof proto.TicTacToeMatchCancelReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMatchCancelReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMatchCancelReq";
        };

        return TicTacToeMatchCancelReq;
    })();

    proto.TicTacToeMatchCancelResp = (function() {

        /**
         * Properties of a TicTacToeMatchCancelResp.
         * @memberof proto
         * @interface ITicTacToeMatchCancelResp
         * @property {proto.ErrorCode|null} [code] TicTacToeMatchCancelResp code
         */

        /**
         * Constructs a new TicTacToeMatchCancelResp.
         * @memberof proto
         * @classdesc Represents a TicTacToeMatchCancelResp.
         * @implements ITicTacToeMatchCancelResp
         * @constructor
         * @param {proto.ITicTacToeMatchCancelResp=} [properties] Properties to set
         */
        function TicTacToeMatchCancelResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeMatchCancelResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.TicTacToeMatchCancelResp
         * @instance
         */
        TicTacToeMatchCancelResp.prototype.code = 0;

        /**
         * Creates a new TicTacToeMatchCancelResp instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {proto.ITicTacToeMatchCancelResp=} [properties] Properties to set
         * @returns {proto.TicTacToeMatchCancelResp} TicTacToeMatchCancelResp instance
         */
        TicTacToeMatchCancelResp.create = function create(properties) {
            return new TicTacToeMatchCancelResp(properties);
        };

        /**
         * Encodes the specified TicTacToeMatchCancelResp message. Does not implicitly {@link proto.TicTacToeMatchCancelResp.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {proto.ITicTacToeMatchCancelResp} message TicTacToeMatchCancelResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchCancelResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMatchCancelResp message, length delimited. Does not implicitly {@link proto.TicTacToeMatchCancelResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {proto.ITicTacToeMatchCancelResp} message TicTacToeMatchCancelResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchCancelResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMatchCancelResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMatchCancelResp} TicTacToeMatchCancelResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchCancelResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMatchCancelResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMatchCancelResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMatchCancelResp} TicTacToeMatchCancelResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchCancelResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMatchCancelResp message.
         * @function verify
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMatchCancelResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeMatchCancelResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMatchCancelResp} TicTacToeMatchCancelResp
         */
        TicTacToeMatchCancelResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMatchCancelResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeMatchCancelResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeMatchCancelResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeMatchCancelResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {proto.TicTacToeMatchCancelResp} message TicTacToeMatchCancelResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMatchCancelResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this TicTacToeMatchCancelResp to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMatchCancelResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMatchCancelResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMatchCancelResp
         * @function getTypeUrl
         * @memberof proto.TicTacToeMatchCancelResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMatchCancelResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMatchCancelResp";
        };

        return TicTacToeMatchCancelResp;
    })();

    proto.TicTacToeMoveReq = (function() {

        /**
         * Properties of a TicTacToeMoveReq.
         * @memberof proto
         * @interface ITicTacToeMoveReq
         * @property {number|null} [index] TicTacToeMoveReq index
         */

        /**
         * Constructs a new TicTacToeMoveReq.
         * @memberof proto
         * @classdesc Represents a TicTacToeMoveReq.
         * @implements ITicTacToeMoveReq
         * @constructor
         * @param {proto.ITicTacToeMoveReq=} [properties] Properties to set
         */
        function TicTacToeMoveReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeMoveReq index.
         * @member {number} index
         * @memberof proto.TicTacToeMoveReq
         * @instance
         */
        TicTacToeMoveReq.prototype.index = 0;

        /**
         * Creates a new TicTacToeMoveReq instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {proto.ITicTacToeMoveReq=} [properties] Properties to set
         * @returns {proto.TicTacToeMoveReq} TicTacToeMoveReq instance
         */
        TicTacToeMoveReq.create = function create(properties) {
            return new TicTacToeMoveReq(properties);
        };

        /**
         * Encodes the specified TicTacToeMoveReq message. Does not implicitly {@link proto.TicTacToeMoveReq.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {proto.ITicTacToeMoveReq} message TicTacToeMoveReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMoveReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.index);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMoveReq message, length delimited. Does not implicitly {@link proto.TicTacToeMoveReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {proto.ITicTacToeMoveReq} message TicTacToeMoveReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMoveReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMoveReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMoveReq} TicTacToeMoveReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMoveReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMoveReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.index = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMoveReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMoveReq} TicTacToeMoveReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMoveReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMoveReq message.
         * @function verify
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMoveReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                if (!$util.isInteger(message.index))
                    return "index: integer expected";
            return null;
        };

        /**
         * Creates a TicTacToeMoveReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMoveReq} TicTacToeMoveReq
         */
        TicTacToeMoveReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMoveReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeMoveReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeMoveReq();
            if (object.index != null)
                message.index = object.index | 0;
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeMoveReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {proto.TicTacToeMoveReq} message TicTacToeMoveReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMoveReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.index = 0;
            if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                object.index = message.index;
            return object;
        };

        /**
         * Converts this TicTacToeMoveReq to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMoveReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMoveReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMoveReq
         * @function getTypeUrl
         * @memberof proto.TicTacToeMoveReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMoveReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMoveReq";
        };

        return TicTacToeMoveReq;
    })();

    proto.TicTacToeMoveResp = (function() {

        /**
         * Properties of a TicTacToeMoveResp.
         * @memberof proto
         * @interface ITicTacToeMoveResp
         * @property {proto.ErrorCode|null} [code] TicTacToeMoveResp code
         */

        /**
         * Constructs a new TicTacToeMoveResp.
         * @memberof proto
         * @classdesc Represents a TicTacToeMoveResp.
         * @implements ITicTacToeMoveResp
         * @constructor
         * @param {proto.ITicTacToeMoveResp=} [properties] Properties to set
         */
        function TicTacToeMoveResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeMoveResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.TicTacToeMoveResp
         * @instance
         */
        TicTacToeMoveResp.prototype.code = 0;

        /**
         * Creates a new TicTacToeMoveResp instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {proto.ITicTacToeMoveResp=} [properties] Properties to set
         * @returns {proto.TicTacToeMoveResp} TicTacToeMoveResp instance
         */
        TicTacToeMoveResp.create = function create(properties) {
            return new TicTacToeMoveResp(properties);
        };

        /**
         * Encodes the specified TicTacToeMoveResp message. Does not implicitly {@link proto.TicTacToeMoveResp.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {proto.ITicTacToeMoveResp} message TicTacToeMoveResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMoveResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMoveResp message, length delimited. Does not implicitly {@link proto.TicTacToeMoveResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {proto.ITicTacToeMoveResp} message TicTacToeMoveResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMoveResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMoveResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMoveResp} TicTacToeMoveResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMoveResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMoveResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMoveResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMoveResp} TicTacToeMoveResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMoveResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMoveResp message.
         * @function verify
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMoveResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeMoveResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMoveResp} TicTacToeMoveResp
         */
        TicTacToeMoveResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMoveResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeMoveResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeMoveResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeMoveResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {proto.TicTacToeMoveResp} message TicTacToeMoveResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMoveResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this TicTacToeMoveResp to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMoveResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMoveResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMoveResp
         * @function getTypeUrl
         * @memberof proto.TicTacToeMoveResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMoveResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMoveResp";
        };

        return TicTacToeMoveResp;
    })();

    proto.TicTacToeResignReq = (function() {

        /**
         * Properties of a TicTacToeResignReq.
         * @memberof proto
         * @interface ITicTacToeResignReq
         */

        /**
         * Constructs a new TicTacToeResignReq.
         * @memberof proto
         * @classdesc Represents a TicTacToeResignReq.
         * @implements ITicTacToeResignReq
         * @constructor
         * @param {proto.ITicTacToeResignReq=} [properties] Properties to set
         */
        function TicTacToeResignReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new TicTacToeResignReq instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {proto.ITicTacToeResignReq=} [properties] Properties to set
         * @returns {proto.TicTacToeResignReq} TicTacToeResignReq instance
         */
        TicTacToeResignReq.create = function create(properties) {
            return new TicTacToeResignReq(properties);
        };

        /**
         * Encodes the specified TicTacToeResignReq message. Does not implicitly {@link proto.TicTacToeResignReq.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {proto.ITicTacToeResignReq} message TicTacToeResignReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeResignReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified TicTacToeResignReq message, length delimited. Does not implicitly {@link proto.TicTacToeResignReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {proto.ITicTacToeResignReq} message TicTacToeResignReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeResignReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeResignReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeResignReq} TicTacToeResignReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeResignReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeResignReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeResignReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeResignReq} TicTacToeResignReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeResignReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeResignReq message.
         * @function verify
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeResignReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a TicTacToeResignReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeResignReq} TicTacToeResignReq
         */
        TicTacToeResignReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeResignReq)
                return object;
            return new $root.proto.TicTacToeResignReq();
        };

        /**
         * Creates a plain object from a TicTacToeResignReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {proto.TicTacToeResignReq} message TicTacToeResignReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeResignReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this TicTacToeResignReq to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeResignReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeResignReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeResignReq
         * @function getTypeUrl
         * @memberof proto.TicTacToeResignReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeResignReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeResignReq";
        };

        return TicTacToeResignReq;
    })();

    proto.TicTacToeResignResp = (function() {

        /**
         * Properties of a TicTacToeResignResp.
         * @memberof proto
         * @interface ITicTacToeResignResp
         * @property {proto.ErrorCode|null} [code] TicTacToeResignResp code
         */

        /**
         * Constructs a new TicTacToeResignResp.
         * @memberof proto
         * @classdesc Represents a TicTacToeResignResp.
         * @implements ITicTacToeResignResp
         * @constructor
         * @param {proto.ITicTacToeResignResp=} [properties] Properties to set
         */
        function TicTacToeResignResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeResignResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.TicTacToeResignResp
         * @instance
         */
        TicTacToeResignResp.prototype.code = 0;

        /**
         * Creates a new TicTacToeResignResp instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {proto.ITicTacToeResignResp=} [properties] Properties to set
         * @returns {proto.TicTacToeResignResp} TicTacToeResignResp instance
         */
        TicTacToeResignResp.create = function create(properties) {
            return new TicTacToeResignResp(properties);
        };

        /**
         * Encodes the specified TicTacToeResignResp message. Does not implicitly {@link proto.TicTacToeResignResp.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {proto.ITicTacToeResignResp} message TicTacToeResignResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeResignResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeResignResp message, length delimited. Does not implicitly {@link proto.TicTacToeResignResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {proto.ITicTacToeResignResp} message TicTacToeResignResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeResignResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeResignResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeResignResp} TicTacToeResignResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeResignResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeResignResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeResignResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeResignResp} TicTacToeResignResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeResignResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeResignResp message.
         * @function verify
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeResignResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeResignResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeResignResp} TicTacToeResignResp
         */
        TicTacToeResignResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeResignResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeResignResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeResignResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeResignResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {proto.TicTacToeResignResp} message TicTacToeResignResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeResignResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this TicTacToeResignResp to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeResignResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeResignResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeResignResp
         * @function getTypeUrl
         * @memberof proto.TicTacToeResignResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeResignResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeResignResp";
        };

        return TicTacToeResignResp;
    })();

    proto.TicTacToeDrawOfferReq = (function() {

        /**
         * Properties of a TicTacToeDrawOfferReq.
         * @memberof proto
         * @interface ITicTacToeDrawOfferReq
         */

        /**
         * Constructs a new TicTacToeDrawOfferReq.
         * @memberof proto
         * @classdesc Represents a TicTacToeDrawOfferReq.
         * @implements ITicTacToeDrawOfferReq
         * @constructor
         * @param {proto.ITicTacToeDrawOfferReq=} [properties] Properties to set
         */
        function TicTacToeDrawOfferReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new TicTacToeDrawOfferReq instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {proto.ITicTacToeDrawOfferReq=} [properties] Properties to set
         * @returns {proto.TicTacToeDrawOfferReq} TicTacToeDrawOfferReq instance
         */
        TicTacToeDrawOfferReq.create = function create(properties) {
            return new TicTacToeDrawOfferReq(properties);
        };

        /**
         * Encodes the specified TicTacToeDrawOfferReq message. Does not implicitly {@link proto.TicTacToeDrawOfferReq.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {proto.ITicTacToeDrawOfferReq} message TicTacToeDrawOfferReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawOfferReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified TicTacToeDrawOfferReq message, length delimited. Does not implicitly {@link proto.TicTacToeDrawOfferReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {proto.ITicTacToeDrawOfferReq} message TicTacToeDrawOfferReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawOfferReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeDrawOfferReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeDrawOfferReq} TicTacToeDrawOfferReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawOfferReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeDrawOfferReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeDrawOfferReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeDrawOfferReq} TicTacToeDrawOfferReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawOfferReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeDrawOfferReq message.
         * @function verify
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeDrawOfferReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a TicTacToeDrawOfferReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeDrawOfferReq} TicTacToeDrawOfferReq
         */
        TicTacToeDrawOfferReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeDrawOfferReq)
                return object;
            return new $root.proto.TicTacToeDrawOfferReq();
        };

        /**
         * Creates a plain object from a TicTacToeDrawOfferReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {proto.TicTacToeDrawOfferReq} message TicTacToeDrawOfferReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeDrawOfferReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this TicTacToeDrawOfferReq to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeDrawOfferReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeDrawOfferReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeDrawOfferReq
         * @function getTypeUrl
         * @memberof proto.TicTacToeDrawOfferReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeDrawOfferReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeDrawOfferReq";
        };

        return TicTacToeDrawOfferReq;
    })();

    proto.TicTacToeDrawOfferResp = (function() {

        /**
         * Properties of a TicTacToeDrawOfferResp.
         * @memberof proto
         * @interface ITicTacToeDrawOfferResp
         * @property {proto.ErrorCode|null} [code] TicTacToeDrawOfferResp code
         */

        /**
         * Constructs a new TicTacToeDrawOfferResp.
         * @memberof proto
         * @classdesc Represents a TicTacToeDrawOfferResp.
         * @implements ITicTacToeDrawOfferResp
         * @constructor
         * @param {proto.ITicTacToeDrawOfferResp=} [properties] Properties to set
         */
        function TicTacToeDrawOfferResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeDrawOfferResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.TicTacToeDrawOfferResp
         * @instance
         */
        TicTacToeDrawOfferResp.prototype.code = 0;

        /**
         * Creates a new TicTacToeDrawOfferResp instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {proto.ITicTacToeDrawOfferResp=} [properties] Properties to set
         * @returns {proto.TicTacToeDrawOfferResp} TicTacToeDrawOfferResp instance
         */
        TicTacToeDrawOfferResp.create = function create(properties) {
            return new TicTacToeDrawOfferResp(properties);
        };

        /**
         * Encodes the specified TicTacToeDrawOfferResp message. Does not implicitly {@link proto.TicTacToeDrawOfferResp.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {proto.ITicTacToeDrawOfferResp} message TicTacToeDrawOfferResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawOfferResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeDrawOfferResp message, length delimited. Does not implicitly {@link proto.TicTacToeDrawOfferResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {proto.ITicTacToeDrawOfferResp} message TicTacToeDrawOfferResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawOfferResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeDrawOfferResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeDrawOfferResp} TicTacToeDrawOfferResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawOfferResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeDrawOfferResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeDrawOfferResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeDrawOfferResp} TicTacToeDrawOfferResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawOfferResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeDrawOfferResp message.
         * @function verify
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeDrawOfferResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeDrawOfferResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeDrawOfferResp} TicTacToeDrawOfferResp
         */
        TicTacToeDrawOfferResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeDrawOfferResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeDrawOfferResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeDrawOfferResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeDrawOfferResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {proto.TicTacToeDrawOfferResp} message TicTacToeDrawOfferResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeDrawOfferResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this TicTacToeDrawOfferResp to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeDrawOfferResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeDrawOfferResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeDrawOfferResp
         * @function getTypeUrl
         * @memberof proto.TicTacToeDrawOfferResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeDrawOfferResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeDrawOfferResp";
        };

        return TicTacToeDrawOfferResp;
    })();

    proto.TicTacToeDrawRespondReq = (function() {

        /**
         * Properties of a TicTacToeDrawRespondReq.
         * @memberof proto
         * @interface ITicTacToeDrawRespondReq
         * @property {boolean|null} [accept] TicTacToeDrawRespondReq accept
         */

        /**
         * Constructs a new TicTacToeDrawRespondReq.
         * @memberof proto
         * @classdesc Represents a TicTacToeDrawRespondReq.
         * @implements ITicTacToeDrawRespondReq
         * @constructor
         * @param {proto.ITicTacToeDrawRespondReq=} [properties] Properties to set
         */
        function TicTacToeDrawRespondReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeDrawRespondReq accept.
         * @member {boolean} accept
         * @memberof proto.TicTacToeDrawRespondReq
         * @instance
         */
        TicTacToeDrawRespondReq.prototype.accept = false;

        /**
         * Creates a new TicTacToeDrawRespondReq instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {proto.ITicTacToeDrawRespondReq=} [properties] Properties to set
         * @returns {proto.TicTacToeDrawRespondReq} TicTacToeDrawRespondReq instance
         */
        TicTacToeDrawRespondReq.create = function create(properties) {
            return new TicTacToeDrawRespondReq(properties);
        };

        /**
         * Encodes the specified TicTacToeDrawRespondReq message. Does not implicitly {@link proto.TicTacToeDrawRespondReq.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {proto.ITicTacToeDrawRespondReq} message TicTacToeDrawRespondReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawRespondReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.accept != null && Object.hasOwnProperty.call(message, "accept"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.accept);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeDrawRespondReq message, length delimited. Does not implicitly {@link proto.TicTacToeDrawRespondReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {proto.ITicTacToeDrawRespondReq} message TicTacToeDrawRespondReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawRespondReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeDrawRespondReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeDrawRespondReq} TicTacToeDrawRespondReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawRespondReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeDrawRespondReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.accept = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeDrawRespondReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeDrawRespondReq} TicTacToeDrawRespondReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawRespondReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeDrawRespondReq message.
         * @function verify
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeDrawRespondReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.accept != null && Object.hasOwnProperty.call(message, "accept"))
                if (typeof message.accept !== "boolean")
                    return "accept: boolean expected";
            return null;
        };

        /**
         * Creates a TicTacToeDrawRespondReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeDrawRespondReq} TicTacToeDrawRespondReq
         */
        TicTacToeDrawRespondReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeDrawRespondReq)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeDrawRespondReq: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeDrawRespondReq();
            if (object.accept != null)
                message.accept = Boolean(object.accept);
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeDrawRespondReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {proto.TicTacToeDrawRespondReq} message TicTacToeDrawRespondReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeDrawRespondReq.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.accept = false;
            if (message.accept != null && Object.hasOwnProperty.call(message, "accept"))
                object.accept = message.accept;
            return object;
        };

        /**
         * Converts this TicTacToeDrawRespondReq to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeDrawRespondReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeDrawRespondReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeDrawRespondReq
         * @function getTypeUrl
         * @memberof proto.TicTacToeDrawRespondReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeDrawRespondReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeDrawRespondReq";
        };

        return TicTacToeDrawRespondReq;
    })();

    proto.TicTacToeDrawRespondResp = (function() {

        /**
         * Properties of a TicTacToeDrawRespondResp.
         * @memberof proto
         * @interface ITicTacToeDrawRespondResp
         * @property {proto.ErrorCode|null} [code] TicTacToeDrawRespondResp code
         */

        /**
         * Constructs a new TicTacToeDrawRespondResp.
         * @memberof proto
         * @classdesc Represents a TicTacToeDrawRespondResp.
         * @implements ITicTacToeDrawRespondResp
         * @constructor
         * @param {proto.ITicTacToeDrawRespondResp=} [properties] Properties to set
         */
        function TicTacToeDrawRespondResp(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeDrawRespondResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.TicTacToeDrawRespondResp
         * @instance
         */
        TicTacToeDrawRespondResp.prototype.code = 0;

        /**
         * Creates a new TicTacToeDrawRespondResp instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {proto.ITicTacToeDrawRespondResp=} [properties] Properties to set
         * @returns {proto.TicTacToeDrawRespondResp} TicTacToeDrawRespondResp instance
         */
        TicTacToeDrawRespondResp.create = function create(properties) {
            return new TicTacToeDrawRespondResp(properties);
        };

        /**
         * Encodes the specified TicTacToeDrawRespondResp message. Does not implicitly {@link proto.TicTacToeDrawRespondResp.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {proto.ITicTacToeDrawRespondResp} message TicTacToeDrawRespondResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawRespondResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeDrawRespondResp message, length delimited. Does not implicitly {@link proto.TicTacToeDrawRespondResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {proto.ITicTacToeDrawRespondResp} message TicTacToeDrawRespondResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawRespondResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeDrawRespondResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeDrawRespondResp} TicTacToeDrawRespondResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawRespondResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeDrawRespondResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeDrawRespondResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeDrawRespondResp} TicTacToeDrawRespondResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawRespondResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeDrawRespondResp message.
         * @function verify
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeDrawRespondResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeDrawRespondResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeDrawRespondResp} TicTacToeDrawRespondResp
         */
        TicTacToeDrawRespondResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeDrawRespondResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeDrawRespondResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeDrawRespondResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeDrawRespondResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {proto.TicTacToeDrawRespondResp} message TicTacToeDrawRespondResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeDrawRespondResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            return object;
        };

        /**
         * Converts this TicTacToeDrawRespondResp to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeDrawRespondResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeDrawRespondResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeDrawRespondResp
         * @function getTypeUrl
         * @memberof proto.TicTacToeDrawRespondResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeDrawRespondResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeDrawRespondResp";
        };

        return TicTacToeDrawRespondResp;
    })();

    proto.TicTacToeRecordListReq = (function() {

        /**
         * Properties of a TicTacToeRecordListReq.
         * @memberof proto
         * @interface ITicTacToeRecordListReq
         */

        /**
         * Constructs a new TicTacToeRecordListReq.
         * @memberof proto
         * @classdesc Represents a TicTacToeRecordListReq.
         * @implements ITicTacToeRecordListReq
         * @constructor
         * @param {proto.ITicTacToeRecordListReq=} [properties] Properties to set
         */
        function TicTacToeRecordListReq(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new TicTacToeRecordListReq instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {proto.ITicTacToeRecordListReq=} [properties] Properties to set
         * @returns {proto.TicTacToeRecordListReq} TicTacToeRecordListReq instance
         */
        TicTacToeRecordListReq.create = function create(properties) {
            return new TicTacToeRecordListReq(properties);
        };

        /**
         * Encodes the specified TicTacToeRecordListReq message. Does not implicitly {@link proto.TicTacToeRecordListReq.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {proto.ITicTacToeRecordListReq} message TicTacToeRecordListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRecordListReq.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Encodes the specified TicTacToeRecordListReq message, length delimited. Does not implicitly {@link proto.TicTacToeRecordListReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {proto.ITicTacToeRecordListReq} message TicTacToeRecordListReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRecordListReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeRecordListReq message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeRecordListReq} TicTacToeRecordListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRecordListReq.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeRecordListReq();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeRecordListReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeRecordListReq} TicTacToeRecordListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRecordListReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeRecordListReq message.
         * @function verify
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeRecordListReq.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            return null;
        };

        /**
         * Creates a TicTacToeRecordListReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeRecordListReq} TicTacToeRecordListReq
         */
        TicTacToeRecordListReq.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeRecordListReq)
                return object;
            return new $root.proto.TicTacToeRecordListReq();
        };

        /**
         * Creates a plain object from a TicTacToeRecordListReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {proto.TicTacToeRecordListReq} message TicTacToeRecordListReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeRecordListReq.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this TicTacToeRecordListReq to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeRecordListReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeRecordListReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeRecordListReq
         * @function getTypeUrl
         * @memberof proto.TicTacToeRecordListReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeRecordListReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeRecordListReq";
        };

        return TicTacToeRecordListReq;
    })();

    proto.TicTacToeRecordListResp = (function() {

        /**
         * Properties of a TicTacToeRecordListResp.
         * @memberof proto
         * @interface ITicTacToeRecordListResp
         * @property {proto.ErrorCode|null} [code] TicTacToeRecordListResp code
         * @property {Array.<proto.ITicTacToeRecordBrief>|null} [records] TicTacToeRecordListResp records
         */

        /**
         * Constructs a new TicTacToeRecordListResp.
         * @memberof proto
         * @classdesc Represents a TicTacToeRecordListResp.
         * @implements ITicTacToeRecordListResp
         * @constructor
         * @param {proto.ITicTacToeRecordListResp=} [properties] Properties to set
         */
        function TicTacToeRecordListResp(properties) {
            this.records = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeRecordListResp code.
         * @member {proto.ErrorCode} code
         * @memberof proto.TicTacToeRecordListResp
         * @instance
         */
        TicTacToeRecordListResp.prototype.code = 0;

        /**
         * TicTacToeRecordListResp records.
         * @member {Array.<proto.ITicTacToeRecordBrief>} records
         * @memberof proto.TicTacToeRecordListResp
         * @instance
         */
        TicTacToeRecordListResp.prototype.records = $util.emptyArray;

        /**
         * Creates a new TicTacToeRecordListResp instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {proto.ITicTacToeRecordListResp=} [properties] Properties to set
         * @returns {proto.TicTacToeRecordListResp} TicTacToeRecordListResp instance
         */
        TicTacToeRecordListResp.create = function create(properties) {
            return new TicTacToeRecordListResp(properties);
        };

        /**
         * Encodes the specified TicTacToeRecordListResp message. Does not implicitly {@link proto.TicTacToeRecordListResp.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {proto.ITicTacToeRecordListResp} message TicTacToeRecordListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRecordListResp.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.records != null && message.records.length)
                for (let i = 0; i < message.records.length; ++i)
                    $root.proto.TicTacToeRecordBrief.encode(message.records[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TicTacToeRecordListResp message, length delimited. Does not implicitly {@link proto.TicTacToeRecordListResp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {proto.ITicTacToeRecordListResp} message TicTacToeRecordListResp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRecordListResp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeRecordListResp message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeRecordListResp} TicTacToeRecordListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRecordListResp.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeRecordListResp();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        if (!(message.records && message.records.length))
                            message.records = [];
                        message.records.push($root.proto.TicTacToeRecordBrief.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeRecordListResp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeRecordListResp} TicTacToeRecordListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRecordListResp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeRecordListResp message.
         * @function verify
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeRecordListResp.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 101:
                case 102:
                case 103:
                case 201:
                case 202:
                case 203:
                case 204:
                case 205:
                case 206:
                case 207:
                case 208:
                case 209:
                case 210:
                case 211:
                case 301:
                case 302:
                case 303:
                case 304:
                    break;
                }
            if (message.records != null && Object.hasOwnProperty.call(message, "records")) {
                if (!Array.isArray(message.records))
                    return "records: array expected";
                for (let i = 0; i < message.records.length; ++i) {
                    let error = $root.proto.TicTacToeRecordBrief.verify(message.records[i], long + 1);
                    if (error)
                        return "records." + error;
                }
            }
            return null;
        };

        /**
         * Creates a TicTacToeRecordListResp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeRecordListResp} TicTacToeRecordListResp
         */
        TicTacToeRecordListResp.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeRecordListResp)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeRecordListResp: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeRecordListResp();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "ErrOk":
            case 0:
                message.code = 0;
                break;
            case "ErrSystem":
            case 1:
                message.code = 1;
                break;
            case "ErrInvalidParam":
            case 2:
                message.code = 2;
                break;
            case "ErrNotLoggedIn":
            case 3:
                message.code = 3;
                break;
            case "ErrServiceUnavailable":
            case 4:
                message.code = 4;
                break;
            case "LoginNameInvalid":
            case 101:
                message.code = 101;
                break;
            case "LoginAlreadyLogin":
            case 102:
                message.code = 102;
                break;
            case "LoginSectorNotFound":
            case 103:
                message.code = 103;
                break;
            case "TicTacToeAlreadyMatching":
            case 201:
                message.code = 201;
                break;
            case "TicTacToeAlreadyInRoom":
            case 202:
                message.code = 202;
                break;
            case "TicTacToeNotMatching":
            case 203:
                message.code = 203;
                break;
            case "TicTacToeNotInRoom":
            case 204:
                message.code = 204;
                break;
            case "TicTacToeRoomFinished":
            case 205:
                message.code = 205;
                break;
            case "TicTacToeNotYourTurn":
            case 206:
                message.code = 206;
                break;
            case "TicTacToeCellOccupied":
            case 207:
                message.code = 207;
                break;
            case "TicTacToeInvalidCell":
            case 208:
                message.code = 208;
                break;
            case "TicTacToeDrawAlreadyPending":
            case 209:
                message.code = 209;
                break;
            case "TicTacToeDrawNotPending":
            case 210:
                message.code = 210;
                break;
            case "TicTacToeDrawSelfRespond":
            case 211:
                message.code = 211;
                break;
            case "ChatContentEmpty":
            case 301:
                message.code = 301;
                break;
            case "ChatContentTooLong":
            case 302:
                message.code = 302;
                break;
            case "ChatChannelInvalid":
            case 303:
                message.code = 303;
                break;
            case "ChatNotInRoom":
            case 304:
                message.code = 304;
                break;
            }
            if (object.records) {
                if (!Array.isArray(object.records))
                    throw TypeError(".proto.TicTacToeRecordListResp.records: array expected");
                message.records = [];
                for (let i = 0; i < object.records.length; ++i) {
                    if (!$util.isObject(object.records[i]))
                        throw TypeError(".proto.TicTacToeRecordListResp.records: object expected");
                    message.records[i] = $root.proto.TicTacToeRecordBrief.fromObject(object.records[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeRecordListResp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {proto.TicTacToeRecordListResp} message TicTacToeRecordListResp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeRecordListResp.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.records = [];
            if (options.defaults)
                object.code = options.enums === String ? "ErrOk" : 0;
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === String ? $root.proto.ErrorCode[message.code] === undefined ? message.code : $root.proto.ErrorCode[message.code] : message.code;
            if (message.records && message.records.length) {
                object.records = [];
                for (let j = 0; j < message.records.length; ++j)
                    object.records[j] = $root.proto.TicTacToeRecordBrief.toObject(message.records[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this TicTacToeRecordListResp to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeRecordListResp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeRecordListResp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeRecordListResp
         * @function getTypeUrl
         * @memberof proto.TicTacToeRecordListResp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeRecordListResp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeRecordListResp";
        };

        return TicTacToeRecordListResp;
    })();

    proto.TicTacToeMatchSuccessPush = (function() {

        /**
         * Properties of a TicTacToeMatchSuccessPush.
         * @memberof proto
         * @interface ITicTacToeMatchSuccessPush
         * @property {number|Long|null} [roomId] TicTacToeMatchSuccessPush roomId
         * @property {number|Long|null} [opponentId] TicTacToeMatchSuccessPush opponentId
         * @property {string|null} [opponentName] TicTacToeMatchSuccessPush opponentName
         * @property {proto.TicTacToePiece|null} [myPiece] TicTacToeMatchSuccessPush myPiece
         */

        /**
         * Constructs a new TicTacToeMatchSuccessPush.
         * @memberof proto
         * @classdesc Represents a TicTacToeMatchSuccessPush.
         * @implements ITicTacToeMatchSuccessPush
         * @constructor
         * @param {proto.ITicTacToeMatchSuccessPush=} [properties] Properties to set
         */
        function TicTacToeMatchSuccessPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeMatchSuccessPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.TicTacToeMatchSuccessPush
         * @instance
         */
        TicTacToeMatchSuccessPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeMatchSuccessPush opponentId.
         * @member {number|Long} opponentId
         * @memberof proto.TicTacToeMatchSuccessPush
         * @instance
         */
        TicTacToeMatchSuccessPush.prototype.opponentId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeMatchSuccessPush opponentName.
         * @member {string} opponentName
         * @memberof proto.TicTacToeMatchSuccessPush
         * @instance
         */
        TicTacToeMatchSuccessPush.prototype.opponentName = "";

        /**
         * TicTacToeMatchSuccessPush myPiece.
         * @member {proto.TicTacToePiece} myPiece
         * @memberof proto.TicTacToeMatchSuccessPush
         * @instance
         */
        TicTacToeMatchSuccessPush.prototype.myPiece = 0;

        /**
         * Creates a new TicTacToeMatchSuccessPush instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {proto.ITicTacToeMatchSuccessPush=} [properties] Properties to set
         * @returns {proto.TicTacToeMatchSuccessPush} TicTacToeMatchSuccessPush instance
         */
        TicTacToeMatchSuccessPush.create = function create(properties) {
            return new TicTacToeMatchSuccessPush(properties);
        };

        /**
         * Encodes the specified TicTacToeMatchSuccessPush message. Does not implicitly {@link proto.TicTacToeMatchSuccessPush.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {proto.ITicTacToeMatchSuccessPush} message TicTacToeMatchSuccessPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchSuccessPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.opponentId != null && Object.hasOwnProperty.call(message, "opponentId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.opponentId);
            if (message.opponentName != null && Object.hasOwnProperty.call(message, "opponentName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.opponentName);
            if (message.myPiece != null && Object.hasOwnProperty.call(message, "myPiece"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.myPiece);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMatchSuccessPush message, length delimited. Does not implicitly {@link proto.TicTacToeMatchSuccessPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {proto.ITicTacToeMatchSuccessPush} message TicTacToeMatchSuccessPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMatchSuccessPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMatchSuccessPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMatchSuccessPush} TicTacToeMatchSuccessPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchSuccessPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMatchSuccessPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.opponentId = reader.int64();
                        break;
                    }
                case 3: {
                        message.opponentName = reader.string();
                        break;
                    }
                case 4: {
                        message.myPiece = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMatchSuccessPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMatchSuccessPush} TicTacToeMatchSuccessPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMatchSuccessPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMatchSuccessPush message.
         * @function verify
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMatchSuccessPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.opponentId != null && Object.hasOwnProperty.call(message, "opponentId"))
                if (!$util.isInteger(message.opponentId) && !(message.opponentId && $util.isInteger(message.opponentId.low) && $util.isInteger(message.opponentId.high)))
                    return "opponentId: integer|Long expected";
            if (message.opponentName != null && Object.hasOwnProperty.call(message, "opponentName"))
                if (!$util.isString(message.opponentName))
                    return "opponentName: string expected";
            if (message.myPiece != null && Object.hasOwnProperty.call(message, "myPiece"))
                switch (message.myPiece) {
                default:
                    return "myPiece: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeMatchSuccessPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMatchSuccessPush} TicTacToeMatchSuccessPush
         */
        TicTacToeMatchSuccessPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMatchSuccessPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeMatchSuccessPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeMatchSuccessPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.opponentId != null)
                if ($util.Long)
                    message.opponentId = $util.Long.fromValue(object.opponentId, false);
                else if (typeof object.opponentId === "string")
                    message.opponentId = parseInt(object.opponentId, 10);
                else if (typeof object.opponentId === "number")
                    message.opponentId = object.opponentId;
                else if (typeof object.opponentId === "object")
                    message.opponentId = new $util.LongBits(object.opponentId.low >>> 0, object.opponentId.high >>> 0).toNumber();
            if (object.opponentName != null)
                message.opponentName = String(object.opponentName);
            switch (object.myPiece) {
            default:
                if (typeof object.myPiece === "number") {
                    message.myPiece = object.myPiece;
                    break;
                }
                break;
            case "PieceNone":
            case 0:
                message.myPiece = 0;
                break;
            case "PieceX":
            case 1:
                message.myPiece = 1;
                break;
            case "PieceO":
            case 2:
                message.myPiece = 2;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeMatchSuccessPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {proto.TicTacToeMatchSuccessPush} message TicTacToeMatchSuccessPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMatchSuccessPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.opponentId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.opponentId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.opponentName = "";
                object.myPiece = options.enums === String ? "PieceNone" : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.opponentId != null && Object.hasOwnProperty.call(message, "opponentId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.opponentId = typeof message.opponentId === "number" ? BigInt(message.opponentId) : $util.Long.fromBits(message.opponentId.low >>> 0, message.opponentId.high >>> 0, false).toBigInt();
                else if (typeof message.opponentId === "number")
                    object.opponentId = options.longs === String ? String(message.opponentId) : message.opponentId;
                else
                    object.opponentId = options.longs === String ? $util.Long.prototype.toString.call(message.opponentId) : options.longs === Number ? new $util.LongBits(message.opponentId.low >>> 0, message.opponentId.high >>> 0).toNumber() : message.opponentId;
            if (message.opponentName != null && Object.hasOwnProperty.call(message, "opponentName"))
                object.opponentName = message.opponentName;
            if (message.myPiece != null && Object.hasOwnProperty.call(message, "myPiece"))
                object.myPiece = options.enums === String ? $root.proto.TicTacToePiece[message.myPiece] === undefined ? message.myPiece : $root.proto.TicTacToePiece[message.myPiece] : message.myPiece;
            return object;
        };

        /**
         * Converts this TicTacToeMatchSuccessPush to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMatchSuccessPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMatchSuccessPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMatchSuccessPush
         * @function getTypeUrl
         * @memberof proto.TicTacToeMatchSuccessPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMatchSuccessPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMatchSuccessPush";
        };

        return TicTacToeMatchSuccessPush;
    })();

    proto.TicTacToeRoomSnapshotPush = (function() {

        /**
         * Properties of a TicTacToeRoomSnapshotPush.
         * @memberof proto
         * @interface ITicTacToeRoomSnapshotPush
         * @property {number|Long|null} [roomId] TicTacToeRoomSnapshotPush roomId
         * @property {proto.ITicTacToePlayerInfo|null} [xPlayer] TicTacToeRoomSnapshotPush xPlayer
         * @property {proto.ITicTacToePlayerInfo|null} [oPlayer] TicTacToeRoomSnapshotPush oPlayer
         * @property {Array.<number>|null} [board] TicTacToeRoomSnapshotPush board
         * @property {proto.TicTacToePiece|null} [currentTurn] TicTacToeRoomSnapshotPush currentTurn
         * @property {number|null} [moveCount] TicTacToeRoomSnapshotPush moveCount
         * @property {number|null} [lastMoveIndex] TicTacToeRoomSnapshotPush lastMoveIndex
         * @property {number|Long|null} [drawOfferPlayerId] TicTacToeRoomSnapshotPush drawOfferPlayerId
         * @property {Array.<proto.IChatMessage>|null} [roomMessages] TicTacToeRoomSnapshotPush roomMessages
         * @property {number|Long|null} [startedAtMillis] TicTacToeRoomSnapshotPush startedAtMillis
         */

        /**
         * Constructs a new TicTacToeRoomSnapshotPush.
         * @memberof proto
         * @classdesc Represents a TicTacToeRoomSnapshotPush.
         * @implements ITicTacToeRoomSnapshotPush
         * @constructor
         * @param {proto.ITicTacToeRoomSnapshotPush=} [properties] Properties to set
         */
        function TicTacToeRoomSnapshotPush(properties) {
            this.board = [];
            this.roomMessages = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeRoomSnapshotPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeRoomSnapshotPush xPlayer.
         * @member {proto.ITicTacToePlayerInfo|null|undefined} xPlayer
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.xPlayer = null;

        /**
         * TicTacToeRoomSnapshotPush oPlayer.
         * @member {proto.ITicTacToePlayerInfo|null|undefined} oPlayer
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.oPlayer = null;

        /**
         * TicTacToeRoomSnapshotPush board.
         * @member {Array.<number>} board
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.board = $util.emptyArray;

        /**
         * TicTacToeRoomSnapshotPush currentTurn.
         * @member {proto.TicTacToePiece} currentTurn
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.currentTurn = 0;

        /**
         * TicTacToeRoomSnapshotPush moveCount.
         * @member {number} moveCount
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.moveCount = 0;

        /**
         * TicTacToeRoomSnapshotPush lastMoveIndex.
         * @member {number} lastMoveIndex
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.lastMoveIndex = 0;

        /**
         * TicTacToeRoomSnapshotPush drawOfferPlayerId.
         * @member {number|Long} drawOfferPlayerId
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.drawOfferPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeRoomSnapshotPush roomMessages.
         * @member {Array.<proto.IChatMessage>} roomMessages
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.roomMessages = $util.emptyArray;

        /**
         * TicTacToeRoomSnapshotPush startedAtMillis.
         * @member {number|Long} startedAtMillis
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         */
        TicTacToeRoomSnapshotPush.prototype.startedAtMillis = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new TicTacToeRoomSnapshotPush instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {proto.ITicTacToeRoomSnapshotPush=} [properties] Properties to set
         * @returns {proto.TicTacToeRoomSnapshotPush} TicTacToeRoomSnapshotPush instance
         */
        TicTacToeRoomSnapshotPush.create = function create(properties) {
            return new TicTacToeRoomSnapshotPush(properties);
        };

        /**
         * Encodes the specified TicTacToeRoomSnapshotPush message. Does not implicitly {@link proto.TicTacToeRoomSnapshotPush.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {proto.ITicTacToeRoomSnapshotPush} message TicTacToeRoomSnapshotPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRoomSnapshotPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.xPlayer != null && Object.hasOwnProperty.call(message, "xPlayer"))
                $root.proto.TicTacToePlayerInfo.encode(message.xPlayer, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.oPlayer != null && Object.hasOwnProperty.call(message, "oPlayer"))
                $root.proto.TicTacToePlayerInfo.encode(message.oPlayer, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.board != null && message.board.length) {
                writer.uint32(/* id 4, wireType 2 =*/34).fork();
                for (let i = 0; i < message.board.length; ++i)
                    writer.int32(message.board[i]);
                writer.ldelim();
            }
            if (message.currentTurn != null && Object.hasOwnProperty.call(message, "currentTurn"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.currentTurn);
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.moveCount);
            if (message.lastMoveIndex != null && Object.hasOwnProperty.call(message, "lastMoveIndex"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.lastMoveIndex);
            if (message.drawOfferPlayerId != null && Object.hasOwnProperty.call(message, "drawOfferPlayerId"))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.drawOfferPlayerId);
            if (message.roomMessages != null && message.roomMessages.length)
                for (let i = 0; i < message.roomMessages.length; ++i)
                    $root.proto.ChatMessage.encode(message.roomMessages[i], writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            if (message.startedAtMillis != null && Object.hasOwnProperty.call(message, "startedAtMillis"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.startedAtMillis);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeRoomSnapshotPush message, length delimited. Does not implicitly {@link proto.TicTacToeRoomSnapshotPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {proto.ITicTacToeRoomSnapshotPush} message TicTacToeRoomSnapshotPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRoomSnapshotPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeRoomSnapshotPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeRoomSnapshotPush} TicTacToeRoomSnapshotPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRoomSnapshotPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeRoomSnapshotPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.xPlayer = $root.proto.TicTacToePlayerInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.oPlayer = $root.proto.TicTacToePlayerInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        if (!(message.board && message.board.length))
                            message.board = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.board.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.board.push(reader.int32());
                        break;
                    }
                case 5: {
                        message.currentTurn = reader.int32();
                        break;
                    }
                case 6: {
                        message.moveCount = reader.int32();
                        break;
                    }
                case 7: {
                        message.lastMoveIndex = reader.int32();
                        break;
                    }
                case 8: {
                        message.drawOfferPlayerId = reader.int64();
                        break;
                    }
                case 9: {
                        if (!(message.roomMessages && message.roomMessages.length))
                            message.roomMessages = [];
                        message.roomMessages.push($root.proto.ChatMessage.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 10: {
                        message.startedAtMillis = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeRoomSnapshotPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeRoomSnapshotPush} TicTacToeRoomSnapshotPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRoomSnapshotPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeRoomSnapshotPush message.
         * @function verify
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeRoomSnapshotPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.xPlayer != null && Object.hasOwnProperty.call(message, "xPlayer")) {
                let error = $root.proto.TicTacToePlayerInfo.verify(message.xPlayer, long + 1);
                if (error)
                    return "xPlayer." + error;
            }
            if (message.oPlayer != null && Object.hasOwnProperty.call(message, "oPlayer")) {
                let error = $root.proto.TicTacToePlayerInfo.verify(message.oPlayer, long + 1);
                if (error)
                    return "oPlayer." + error;
            }
            if (message.board != null && Object.hasOwnProperty.call(message, "board")) {
                if (!Array.isArray(message.board))
                    return "board: array expected";
                for (let i = 0; i < message.board.length; ++i)
                    if (!$util.isInteger(message.board[i]))
                        return "board: integer[] expected";
            }
            if (message.currentTurn != null && Object.hasOwnProperty.call(message, "currentTurn"))
                switch (message.currentTurn) {
                default:
                    return "currentTurn: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                if (!$util.isInteger(message.moveCount))
                    return "moveCount: integer expected";
            if (message.lastMoveIndex != null && Object.hasOwnProperty.call(message, "lastMoveIndex"))
                if (!$util.isInteger(message.lastMoveIndex))
                    return "lastMoveIndex: integer expected";
            if (message.drawOfferPlayerId != null && Object.hasOwnProperty.call(message, "drawOfferPlayerId"))
                if (!$util.isInteger(message.drawOfferPlayerId) && !(message.drawOfferPlayerId && $util.isInteger(message.drawOfferPlayerId.low) && $util.isInteger(message.drawOfferPlayerId.high)))
                    return "drawOfferPlayerId: integer|Long expected";
            if (message.roomMessages != null && Object.hasOwnProperty.call(message, "roomMessages")) {
                if (!Array.isArray(message.roomMessages))
                    return "roomMessages: array expected";
                for (let i = 0; i < message.roomMessages.length; ++i) {
                    let error = $root.proto.ChatMessage.verify(message.roomMessages[i], long + 1);
                    if (error)
                        return "roomMessages." + error;
                }
            }
            if (message.startedAtMillis != null && Object.hasOwnProperty.call(message, "startedAtMillis"))
                if (!$util.isInteger(message.startedAtMillis) && !(message.startedAtMillis && $util.isInteger(message.startedAtMillis.low) && $util.isInteger(message.startedAtMillis.high)))
                    return "startedAtMillis: integer|Long expected";
            return null;
        };

        /**
         * Creates a TicTacToeRoomSnapshotPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeRoomSnapshotPush} TicTacToeRoomSnapshotPush
         */
        TicTacToeRoomSnapshotPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeRoomSnapshotPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeRoomSnapshotPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeRoomSnapshotPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.xPlayer != null) {
                if (!$util.isObject(object.xPlayer))
                    throw TypeError(".proto.TicTacToeRoomSnapshotPush.xPlayer: object expected");
                message.xPlayer = $root.proto.TicTacToePlayerInfo.fromObject(object.xPlayer, long + 1);
            }
            if (object.oPlayer != null) {
                if (!$util.isObject(object.oPlayer))
                    throw TypeError(".proto.TicTacToeRoomSnapshotPush.oPlayer: object expected");
                message.oPlayer = $root.proto.TicTacToePlayerInfo.fromObject(object.oPlayer, long + 1);
            }
            if (object.board) {
                if (!Array.isArray(object.board))
                    throw TypeError(".proto.TicTacToeRoomSnapshotPush.board: array expected");
                message.board = [];
                for (let i = 0; i < object.board.length; ++i)
                    message.board[i] = object.board[i] | 0;
            }
            switch (object.currentTurn) {
            default:
                if (typeof object.currentTurn === "number") {
                    message.currentTurn = object.currentTurn;
                    break;
                }
                break;
            case "PieceNone":
            case 0:
                message.currentTurn = 0;
                break;
            case "PieceX":
            case 1:
                message.currentTurn = 1;
                break;
            case "PieceO":
            case 2:
                message.currentTurn = 2;
                break;
            }
            if (object.moveCount != null)
                message.moveCount = object.moveCount | 0;
            if (object.lastMoveIndex != null)
                message.lastMoveIndex = object.lastMoveIndex | 0;
            if (object.drawOfferPlayerId != null)
                if ($util.Long)
                    message.drawOfferPlayerId = $util.Long.fromValue(object.drawOfferPlayerId, false);
                else if (typeof object.drawOfferPlayerId === "string")
                    message.drawOfferPlayerId = parseInt(object.drawOfferPlayerId, 10);
                else if (typeof object.drawOfferPlayerId === "number")
                    message.drawOfferPlayerId = object.drawOfferPlayerId;
                else if (typeof object.drawOfferPlayerId === "object")
                    message.drawOfferPlayerId = new $util.LongBits(object.drawOfferPlayerId.low >>> 0, object.drawOfferPlayerId.high >>> 0).toNumber();
            if (object.roomMessages) {
                if (!Array.isArray(object.roomMessages))
                    throw TypeError(".proto.TicTacToeRoomSnapshotPush.roomMessages: array expected");
                message.roomMessages = [];
                for (let i = 0; i < object.roomMessages.length; ++i) {
                    if (!$util.isObject(object.roomMessages[i]))
                        throw TypeError(".proto.TicTacToeRoomSnapshotPush.roomMessages: object expected");
                    message.roomMessages[i] = $root.proto.ChatMessage.fromObject(object.roomMessages[i], long + 1);
                }
            }
            if (object.startedAtMillis != null)
                if ($util.Long)
                    message.startedAtMillis = $util.Long.fromValue(object.startedAtMillis, false);
                else if (typeof object.startedAtMillis === "string")
                    message.startedAtMillis = parseInt(object.startedAtMillis, 10);
                else if (typeof object.startedAtMillis === "number")
                    message.startedAtMillis = object.startedAtMillis;
                else if (typeof object.startedAtMillis === "object")
                    message.startedAtMillis = new $util.LongBits(object.startedAtMillis.low >>> 0, object.startedAtMillis.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeRoomSnapshotPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {proto.TicTacToeRoomSnapshotPush} message TicTacToeRoomSnapshotPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeRoomSnapshotPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults) {
                object.board = [];
                object.roomMessages = [];
            }
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.xPlayer = null;
                object.oPlayer = null;
                object.currentTurn = options.enums === String ? "PieceNone" : 0;
                object.moveCount = 0;
                object.lastMoveIndex = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.drawOfferPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.drawOfferPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.startedAtMillis = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.startedAtMillis = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.xPlayer != null && Object.hasOwnProperty.call(message, "xPlayer"))
                object.xPlayer = $root.proto.TicTacToePlayerInfo.toObject(message.xPlayer, options, q + 1);
            if (message.oPlayer != null && Object.hasOwnProperty.call(message, "oPlayer"))
                object.oPlayer = $root.proto.TicTacToePlayerInfo.toObject(message.oPlayer, options, q + 1);
            if (message.board && message.board.length) {
                object.board = [];
                for (let j = 0; j < message.board.length; ++j)
                    object.board[j] = message.board[j];
            }
            if (message.currentTurn != null && Object.hasOwnProperty.call(message, "currentTurn"))
                object.currentTurn = options.enums === String ? $root.proto.TicTacToePiece[message.currentTurn] === undefined ? message.currentTurn : $root.proto.TicTacToePiece[message.currentTurn] : message.currentTurn;
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                object.moveCount = message.moveCount;
            if (message.lastMoveIndex != null && Object.hasOwnProperty.call(message, "lastMoveIndex"))
                object.lastMoveIndex = message.lastMoveIndex;
            if (message.drawOfferPlayerId != null && Object.hasOwnProperty.call(message, "drawOfferPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.drawOfferPlayerId = typeof message.drawOfferPlayerId === "number" ? BigInt(message.drawOfferPlayerId) : $util.Long.fromBits(message.drawOfferPlayerId.low >>> 0, message.drawOfferPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.drawOfferPlayerId === "number")
                    object.drawOfferPlayerId = options.longs === String ? String(message.drawOfferPlayerId) : message.drawOfferPlayerId;
                else
                    object.drawOfferPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.drawOfferPlayerId) : options.longs === Number ? new $util.LongBits(message.drawOfferPlayerId.low >>> 0, message.drawOfferPlayerId.high >>> 0).toNumber() : message.drawOfferPlayerId;
            if (message.roomMessages && message.roomMessages.length) {
                object.roomMessages = [];
                for (let j = 0; j < message.roomMessages.length; ++j)
                    object.roomMessages[j] = $root.proto.ChatMessage.toObject(message.roomMessages[j], options, q + 1);
            }
            if (message.startedAtMillis != null && Object.hasOwnProperty.call(message, "startedAtMillis"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.startedAtMillis = typeof message.startedAtMillis === "number" ? BigInt(message.startedAtMillis) : $util.Long.fromBits(message.startedAtMillis.low >>> 0, message.startedAtMillis.high >>> 0, false).toBigInt();
                else if (typeof message.startedAtMillis === "number")
                    object.startedAtMillis = options.longs === String ? String(message.startedAtMillis) : message.startedAtMillis;
                else
                    object.startedAtMillis = options.longs === String ? $util.Long.prototype.toString.call(message.startedAtMillis) : options.longs === Number ? new $util.LongBits(message.startedAtMillis.low >>> 0, message.startedAtMillis.high >>> 0).toNumber() : message.startedAtMillis;
            return object;
        };

        /**
         * Converts this TicTacToeRoomSnapshotPush to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeRoomSnapshotPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeRoomSnapshotPush
         * @function getTypeUrl
         * @memberof proto.TicTacToeRoomSnapshotPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeRoomSnapshotPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeRoomSnapshotPush";
        };

        return TicTacToeRoomSnapshotPush;
    })();

    proto.TicTacToeMovePush = (function() {

        /**
         * Properties of a TicTacToeMovePush.
         * @memberof proto
         * @interface ITicTacToeMovePush
         * @property {number|Long|null} [roomId] TicTacToeMovePush roomId
         * @property {number|Long|null} [playerId] TicTacToeMovePush playerId
         * @property {proto.TicTacToePiece|null} [piece] TicTacToeMovePush piece
         * @property {number|null} [index] TicTacToeMovePush index
         * @property {number|null} [moveCount] TicTacToeMovePush moveCount
         * @property {proto.TicTacToePiece|null} [nextTurn] TicTacToeMovePush nextTurn
         */

        /**
         * Constructs a new TicTacToeMovePush.
         * @memberof proto
         * @classdesc Represents a TicTacToeMovePush.
         * @implements ITicTacToeMovePush
         * @constructor
         * @param {proto.ITicTacToeMovePush=} [properties] Properties to set
         */
        function TicTacToeMovePush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeMovePush roomId.
         * @member {number|Long} roomId
         * @memberof proto.TicTacToeMovePush
         * @instance
         */
        TicTacToeMovePush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeMovePush playerId.
         * @member {number|Long} playerId
         * @memberof proto.TicTacToeMovePush
         * @instance
         */
        TicTacToeMovePush.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeMovePush piece.
         * @member {proto.TicTacToePiece} piece
         * @memberof proto.TicTacToeMovePush
         * @instance
         */
        TicTacToeMovePush.prototype.piece = 0;

        /**
         * TicTacToeMovePush index.
         * @member {number} index
         * @memberof proto.TicTacToeMovePush
         * @instance
         */
        TicTacToeMovePush.prototype.index = 0;

        /**
         * TicTacToeMovePush moveCount.
         * @member {number} moveCount
         * @memberof proto.TicTacToeMovePush
         * @instance
         */
        TicTacToeMovePush.prototype.moveCount = 0;

        /**
         * TicTacToeMovePush nextTurn.
         * @member {proto.TicTacToePiece} nextTurn
         * @memberof proto.TicTacToeMovePush
         * @instance
         */
        TicTacToeMovePush.prototype.nextTurn = 0;

        /**
         * Creates a new TicTacToeMovePush instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {proto.ITicTacToeMovePush=} [properties] Properties to set
         * @returns {proto.TicTacToeMovePush} TicTacToeMovePush instance
         */
        TicTacToeMovePush.create = function create(properties) {
            return new TicTacToeMovePush(properties);
        };

        /**
         * Encodes the specified TicTacToeMovePush message. Does not implicitly {@link proto.TicTacToeMovePush.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {proto.ITicTacToeMovePush} message TicTacToeMovePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMovePush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.playerId);
            if (message.piece != null && Object.hasOwnProperty.call(message, "piece"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.piece);
            if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.index);
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.moveCount);
            if (message.nextTurn != null && Object.hasOwnProperty.call(message, "nextTurn"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.nextTurn);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeMovePush message, length delimited. Does not implicitly {@link proto.TicTacToeMovePush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {proto.ITicTacToeMovePush} message TicTacToeMovePush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeMovePush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeMovePush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeMovePush} TicTacToeMovePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMovePush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeMovePush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.piece = reader.int32();
                        break;
                    }
                case 4: {
                        message.index = reader.int32();
                        break;
                    }
                case 5: {
                        message.moveCount = reader.int32();
                        break;
                    }
                case 6: {
                        message.nextTurn = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeMovePush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeMovePush} TicTacToeMovePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeMovePush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeMovePush message.
         * @function verify
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeMovePush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.piece != null && Object.hasOwnProperty.call(message, "piece"))
                switch (message.piece) {
                default:
                    return "piece: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                if (!$util.isInteger(message.index))
                    return "index: integer expected";
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                if (!$util.isInteger(message.moveCount))
                    return "moveCount: integer expected";
            if (message.nextTurn != null && Object.hasOwnProperty.call(message, "nextTurn"))
                switch (message.nextTurn) {
                default:
                    return "nextTurn: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            return null;
        };

        /**
         * Creates a TicTacToeMovePush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeMovePush} TicTacToeMovePush
         */
        TicTacToeMovePush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeMovePush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeMovePush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeMovePush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            switch (object.piece) {
            default:
                if (typeof object.piece === "number") {
                    message.piece = object.piece;
                    break;
                }
                break;
            case "PieceNone":
            case 0:
                message.piece = 0;
                break;
            case "PieceX":
            case 1:
                message.piece = 1;
                break;
            case "PieceO":
            case 2:
                message.piece = 2;
                break;
            }
            if (object.index != null)
                message.index = object.index | 0;
            if (object.moveCount != null)
                message.moveCount = object.moveCount | 0;
            switch (object.nextTurn) {
            default:
                if (typeof object.nextTurn === "number") {
                    message.nextTurn = object.nextTurn;
                    break;
                }
                break;
            case "PieceNone":
            case 0:
                message.nextTurn = 0;
                break;
            case "PieceX":
            case 1:
                message.nextTurn = 1;
                break;
            case "PieceO":
            case 2:
                message.nextTurn = 2;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeMovePush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {proto.TicTacToeMovePush} message TicTacToeMovePush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeMovePush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.piece = options.enums === String ? "PieceNone" : 0;
                object.index = 0;
                object.moveCount = 0;
                object.nextTurn = options.enums === String ? "PieceNone" : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.piece != null && Object.hasOwnProperty.call(message, "piece"))
                object.piece = options.enums === String ? $root.proto.TicTacToePiece[message.piece] === undefined ? message.piece : $root.proto.TicTacToePiece[message.piece] : message.piece;
            if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                object.index = message.index;
            if (message.moveCount != null && Object.hasOwnProperty.call(message, "moveCount"))
                object.moveCount = message.moveCount;
            if (message.nextTurn != null && Object.hasOwnProperty.call(message, "nextTurn"))
                object.nextTurn = options.enums === String ? $root.proto.TicTacToePiece[message.nextTurn] === undefined ? message.nextTurn : $root.proto.TicTacToePiece[message.nextTurn] : message.nextTurn;
            return object;
        };

        /**
         * Converts this TicTacToeMovePush to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeMovePush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeMovePush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeMovePush
         * @function getTypeUrl
         * @memberof proto.TicTacToeMovePush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeMovePush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeMovePush";
        };

        return TicTacToeMovePush;
    })();

    proto.TicTacToeDrawOfferPush = (function() {

        /**
         * Properties of a TicTacToeDrawOfferPush.
         * @memberof proto
         * @interface ITicTacToeDrawOfferPush
         * @property {number|Long|null} [roomId] TicTacToeDrawOfferPush roomId
         * @property {number|Long|null} [fromPlayerId] TicTacToeDrawOfferPush fromPlayerId
         * @property {string|null} [fromNickname] TicTacToeDrawOfferPush fromNickname
         */

        /**
         * Constructs a new TicTacToeDrawOfferPush.
         * @memberof proto
         * @classdesc Represents a TicTacToeDrawOfferPush.
         * @implements ITicTacToeDrawOfferPush
         * @constructor
         * @param {proto.ITicTacToeDrawOfferPush=} [properties] Properties to set
         */
        function TicTacToeDrawOfferPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeDrawOfferPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.TicTacToeDrawOfferPush
         * @instance
         */
        TicTacToeDrawOfferPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeDrawOfferPush fromPlayerId.
         * @member {number|Long} fromPlayerId
         * @memberof proto.TicTacToeDrawOfferPush
         * @instance
         */
        TicTacToeDrawOfferPush.prototype.fromPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeDrawOfferPush fromNickname.
         * @member {string} fromNickname
         * @memberof proto.TicTacToeDrawOfferPush
         * @instance
         */
        TicTacToeDrawOfferPush.prototype.fromNickname = "";

        /**
         * Creates a new TicTacToeDrawOfferPush instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {proto.ITicTacToeDrawOfferPush=} [properties] Properties to set
         * @returns {proto.TicTacToeDrawOfferPush} TicTacToeDrawOfferPush instance
         */
        TicTacToeDrawOfferPush.create = function create(properties) {
            return new TicTacToeDrawOfferPush(properties);
        };

        /**
         * Encodes the specified TicTacToeDrawOfferPush message. Does not implicitly {@link proto.TicTacToeDrawOfferPush.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {proto.ITicTacToeDrawOfferPush} message TicTacToeDrawOfferPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawOfferPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.fromPlayerId != null && Object.hasOwnProperty.call(message, "fromPlayerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.fromPlayerId);
            if (message.fromNickname != null && Object.hasOwnProperty.call(message, "fromNickname"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.fromNickname);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeDrawOfferPush message, length delimited. Does not implicitly {@link proto.TicTacToeDrawOfferPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {proto.ITicTacToeDrawOfferPush} message TicTacToeDrawOfferPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawOfferPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeDrawOfferPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeDrawOfferPush} TicTacToeDrawOfferPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawOfferPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeDrawOfferPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.fromPlayerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.fromNickname = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeDrawOfferPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeDrawOfferPush} TicTacToeDrawOfferPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawOfferPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeDrawOfferPush message.
         * @function verify
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeDrawOfferPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.fromPlayerId != null && Object.hasOwnProperty.call(message, "fromPlayerId"))
                if (!$util.isInteger(message.fromPlayerId) && !(message.fromPlayerId && $util.isInteger(message.fromPlayerId.low) && $util.isInteger(message.fromPlayerId.high)))
                    return "fromPlayerId: integer|Long expected";
            if (message.fromNickname != null && Object.hasOwnProperty.call(message, "fromNickname"))
                if (!$util.isString(message.fromNickname))
                    return "fromNickname: string expected";
            return null;
        };

        /**
         * Creates a TicTacToeDrawOfferPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeDrawOfferPush} TicTacToeDrawOfferPush
         */
        TicTacToeDrawOfferPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeDrawOfferPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeDrawOfferPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeDrawOfferPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.fromPlayerId != null)
                if ($util.Long)
                    message.fromPlayerId = $util.Long.fromValue(object.fromPlayerId, false);
                else if (typeof object.fromPlayerId === "string")
                    message.fromPlayerId = parseInt(object.fromPlayerId, 10);
                else if (typeof object.fromPlayerId === "number")
                    message.fromPlayerId = object.fromPlayerId;
                else if (typeof object.fromPlayerId === "object")
                    message.fromPlayerId = new $util.LongBits(object.fromPlayerId.low >>> 0, object.fromPlayerId.high >>> 0).toNumber();
            if (object.fromNickname != null)
                message.fromNickname = String(object.fromNickname);
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeDrawOfferPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {proto.TicTacToeDrawOfferPush} message TicTacToeDrawOfferPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeDrawOfferPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.fromPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.fromPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.fromNickname = "";
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.fromPlayerId != null && Object.hasOwnProperty.call(message, "fromPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.fromPlayerId = typeof message.fromPlayerId === "number" ? BigInt(message.fromPlayerId) : $util.Long.fromBits(message.fromPlayerId.low >>> 0, message.fromPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.fromPlayerId === "number")
                    object.fromPlayerId = options.longs === String ? String(message.fromPlayerId) : message.fromPlayerId;
                else
                    object.fromPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.fromPlayerId) : options.longs === Number ? new $util.LongBits(message.fromPlayerId.low >>> 0, message.fromPlayerId.high >>> 0).toNumber() : message.fromPlayerId;
            if (message.fromNickname != null && Object.hasOwnProperty.call(message, "fromNickname"))
                object.fromNickname = message.fromNickname;
            return object;
        };

        /**
         * Converts this TicTacToeDrawOfferPush to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeDrawOfferPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeDrawOfferPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeDrawOfferPush
         * @function getTypeUrl
         * @memberof proto.TicTacToeDrawOfferPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeDrawOfferPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeDrawOfferPush";
        };

        return TicTacToeDrawOfferPush;
    })();

    proto.TicTacToeDrawResultPush = (function() {

        /**
         * Properties of a TicTacToeDrawResultPush.
         * @memberof proto
         * @interface ITicTacToeDrawResultPush
         * @property {number|Long|null} [roomId] TicTacToeDrawResultPush roomId
         * @property {boolean|null} [accepted] TicTacToeDrawResultPush accepted
         * @property {number|Long|null} [byPlayerId] TicTacToeDrawResultPush byPlayerId
         */

        /**
         * Constructs a new TicTacToeDrawResultPush.
         * @memberof proto
         * @classdesc Represents a TicTacToeDrawResultPush.
         * @implements ITicTacToeDrawResultPush
         * @constructor
         * @param {proto.ITicTacToeDrawResultPush=} [properties] Properties to set
         */
        function TicTacToeDrawResultPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeDrawResultPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.TicTacToeDrawResultPush
         * @instance
         */
        TicTacToeDrawResultPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeDrawResultPush accepted.
         * @member {boolean} accepted
         * @memberof proto.TicTacToeDrawResultPush
         * @instance
         */
        TicTacToeDrawResultPush.prototype.accepted = false;

        /**
         * TicTacToeDrawResultPush byPlayerId.
         * @member {number|Long} byPlayerId
         * @memberof proto.TicTacToeDrawResultPush
         * @instance
         */
        TicTacToeDrawResultPush.prototype.byPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new TicTacToeDrawResultPush instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {proto.ITicTacToeDrawResultPush=} [properties] Properties to set
         * @returns {proto.TicTacToeDrawResultPush} TicTacToeDrawResultPush instance
         */
        TicTacToeDrawResultPush.create = function create(properties) {
            return new TicTacToeDrawResultPush(properties);
        };

        /**
         * Encodes the specified TicTacToeDrawResultPush message. Does not implicitly {@link proto.TicTacToeDrawResultPush.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {proto.ITicTacToeDrawResultPush} message TicTacToeDrawResultPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawResultPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.accepted != null && Object.hasOwnProperty.call(message, "accepted"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.accepted);
            if (message.byPlayerId != null && Object.hasOwnProperty.call(message, "byPlayerId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.byPlayerId);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeDrawResultPush message, length delimited. Does not implicitly {@link proto.TicTacToeDrawResultPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {proto.ITicTacToeDrawResultPush} message TicTacToeDrawResultPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeDrawResultPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeDrawResultPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeDrawResultPush} TicTacToeDrawResultPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawResultPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeDrawResultPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.accepted = reader.bool();
                        break;
                    }
                case 3: {
                        message.byPlayerId = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeDrawResultPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeDrawResultPush} TicTacToeDrawResultPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeDrawResultPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeDrawResultPush message.
         * @function verify
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeDrawResultPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.accepted != null && Object.hasOwnProperty.call(message, "accepted"))
                if (typeof message.accepted !== "boolean")
                    return "accepted: boolean expected";
            if (message.byPlayerId != null && Object.hasOwnProperty.call(message, "byPlayerId"))
                if (!$util.isInteger(message.byPlayerId) && !(message.byPlayerId && $util.isInteger(message.byPlayerId.low) && $util.isInteger(message.byPlayerId.high)))
                    return "byPlayerId: integer|Long expected";
            return null;
        };

        /**
         * Creates a TicTacToeDrawResultPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeDrawResultPush} TicTacToeDrawResultPush
         */
        TicTacToeDrawResultPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeDrawResultPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeDrawResultPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeDrawResultPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.accepted != null)
                message.accepted = Boolean(object.accepted);
            if (object.byPlayerId != null)
                if ($util.Long)
                    message.byPlayerId = $util.Long.fromValue(object.byPlayerId, false);
                else if (typeof object.byPlayerId === "string")
                    message.byPlayerId = parseInt(object.byPlayerId, 10);
                else if (typeof object.byPlayerId === "number")
                    message.byPlayerId = object.byPlayerId;
                else if (typeof object.byPlayerId === "object")
                    message.byPlayerId = new $util.LongBits(object.byPlayerId.low >>> 0, object.byPlayerId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeDrawResultPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {proto.TicTacToeDrawResultPush} message TicTacToeDrawResultPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeDrawResultPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.accepted = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.byPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.byPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.accepted != null && Object.hasOwnProperty.call(message, "accepted"))
                object.accepted = message.accepted;
            if (message.byPlayerId != null && Object.hasOwnProperty.call(message, "byPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.byPlayerId = typeof message.byPlayerId === "number" ? BigInt(message.byPlayerId) : $util.Long.fromBits(message.byPlayerId.low >>> 0, message.byPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.byPlayerId === "number")
                    object.byPlayerId = options.longs === String ? String(message.byPlayerId) : message.byPlayerId;
                else
                    object.byPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.byPlayerId) : options.longs === Number ? new $util.LongBits(message.byPlayerId.low >>> 0, message.byPlayerId.high >>> 0).toNumber() : message.byPlayerId;
            return object;
        };

        /**
         * Converts this TicTacToeDrawResultPush to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeDrawResultPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeDrawResultPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeDrawResultPush
         * @function getTypeUrl
         * @memberof proto.TicTacToeDrawResultPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeDrawResultPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeDrawResultPush";
        };

        return TicTacToeDrawResultPush;
    })();

    proto.TicTacToePlayerStatusPush = (function() {

        /**
         * Properties of a TicTacToePlayerStatusPush.
         * @memberof proto
         * @interface ITicTacToePlayerStatusPush
         * @property {number|Long|null} [roomId] TicTacToePlayerStatusPush roomId
         * @property {number|Long|null} [playerId] TicTacToePlayerStatusPush playerId
         * @property {boolean|null} [online] TicTacToePlayerStatusPush online
         */

        /**
         * Constructs a new TicTacToePlayerStatusPush.
         * @memberof proto
         * @classdesc Represents a TicTacToePlayerStatusPush.
         * @implements ITicTacToePlayerStatusPush
         * @constructor
         * @param {proto.ITicTacToePlayerStatusPush=} [properties] Properties to set
         */
        function TicTacToePlayerStatusPush(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToePlayerStatusPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.TicTacToePlayerStatusPush
         * @instance
         */
        TicTacToePlayerStatusPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToePlayerStatusPush playerId.
         * @member {number|Long} playerId
         * @memberof proto.TicTacToePlayerStatusPush
         * @instance
         */
        TicTacToePlayerStatusPush.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToePlayerStatusPush online.
         * @member {boolean} online
         * @memberof proto.TicTacToePlayerStatusPush
         * @instance
         */
        TicTacToePlayerStatusPush.prototype.online = false;

        /**
         * Creates a new TicTacToePlayerStatusPush instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {proto.ITicTacToePlayerStatusPush=} [properties] Properties to set
         * @returns {proto.TicTacToePlayerStatusPush} TicTacToePlayerStatusPush instance
         */
        TicTacToePlayerStatusPush.create = function create(properties) {
            return new TicTacToePlayerStatusPush(properties);
        };

        /**
         * Encodes the specified TicTacToePlayerStatusPush message. Does not implicitly {@link proto.TicTacToePlayerStatusPush.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {proto.ITicTacToePlayerStatusPush} message TicTacToePlayerStatusPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToePlayerStatusPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.playerId);
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.online);
            return writer;
        };

        /**
         * Encodes the specified TicTacToePlayerStatusPush message, length delimited. Does not implicitly {@link proto.TicTacToePlayerStatusPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {proto.ITicTacToePlayerStatusPush} message TicTacToePlayerStatusPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToePlayerStatusPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToePlayerStatusPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToePlayerStatusPush} TicTacToePlayerStatusPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToePlayerStatusPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToePlayerStatusPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.online = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToePlayerStatusPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToePlayerStatusPush} TicTacToePlayerStatusPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToePlayerStatusPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToePlayerStatusPush message.
         * @function verify
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToePlayerStatusPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                if (typeof message.online !== "boolean")
                    return "online: boolean expected";
            return null;
        };

        /**
         * Creates a TicTacToePlayerStatusPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToePlayerStatusPush} TicTacToePlayerStatusPush
         */
        TicTacToePlayerStatusPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToePlayerStatusPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToePlayerStatusPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToePlayerStatusPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.online != null)
                message.online = Boolean(object.online);
            return message;
        };

        /**
         * Creates a plain object from a TicTacToePlayerStatusPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {proto.TicTacToePlayerStatusPush} message TicTacToePlayerStatusPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToePlayerStatusPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.online = false;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                object.online = message.online;
            return object;
        };

        /**
         * Converts this TicTacToePlayerStatusPush to JSON.
         * @function toJSON
         * @memberof proto.TicTacToePlayerStatusPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToePlayerStatusPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToePlayerStatusPush
         * @function getTypeUrl
         * @memberof proto.TicTacToePlayerStatusPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToePlayerStatusPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToePlayerStatusPush";
        };

        return TicTacToePlayerStatusPush;
    })();

    proto.TicTacToeGameOverPush = (function() {

        /**
         * Properties of a TicTacToeGameOverPush.
         * @memberof proto
         * @interface ITicTacToeGameOverPush
         * @property {number|Long|null} [roomId] TicTacToeGameOverPush roomId
         * @property {proto.TicTacToePiece|null} [winnerPiece] TicTacToeGameOverPush winnerPiece
         * @property {number|Long|null} [winnerPlayerId] TicTacToeGameOverPush winnerPlayerId
         * @property {proto.TicTacToeGameOverReason|null} [reason] TicTacToeGameOverPush reason
         * @property {Array.<number>|null} [winningLine] TicTacToeGameOverPush winningLine
         * @property {number|null} [totalMoves] TicTacToeGameOverPush totalMoves
         * @property {number|Long|null} [endedAtMillis] TicTacToeGameOverPush endedAtMillis
         */

        /**
         * Constructs a new TicTacToeGameOverPush.
         * @memberof proto
         * @classdesc Represents a TicTacToeGameOverPush.
         * @implements ITicTacToeGameOverPush
         * @constructor
         * @param {proto.ITicTacToeGameOverPush=} [properties] Properties to set
         */
        function TicTacToeGameOverPush(properties) {
            this.winningLine = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeGameOverPush roomId.
         * @member {number|Long} roomId
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         */
        TicTacToeGameOverPush.prototype.roomId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeGameOverPush winnerPiece.
         * @member {proto.TicTacToePiece} winnerPiece
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         */
        TicTacToeGameOverPush.prototype.winnerPiece = 0;

        /**
         * TicTacToeGameOverPush winnerPlayerId.
         * @member {number|Long} winnerPlayerId
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         */
        TicTacToeGameOverPush.prototype.winnerPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeGameOverPush reason.
         * @member {proto.TicTacToeGameOverReason} reason
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         */
        TicTacToeGameOverPush.prototype.reason = 0;

        /**
         * TicTacToeGameOverPush winningLine.
         * @member {Array.<number>} winningLine
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         */
        TicTacToeGameOverPush.prototype.winningLine = $util.emptyArray;

        /**
         * TicTacToeGameOverPush totalMoves.
         * @member {number} totalMoves
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         */
        TicTacToeGameOverPush.prototype.totalMoves = 0;

        /**
         * TicTacToeGameOverPush endedAtMillis.
         * @member {number|Long} endedAtMillis
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         */
        TicTacToeGameOverPush.prototype.endedAtMillis = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new TicTacToeGameOverPush instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {proto.ITicTacToeGameOverPush=} [properties] Properties to set
         * @returns {proto.TicTacToeGameOverPush} TicTacToeGameOverPush instance
         */
        TicTacToeGameOverPush.create = function create(properties) {
            return new TicTacToeGameOverPush(properties);
        };

        /**
         * Encodes the specified TicTacToeGameOverPush message. Does not implicitly {@link proto.TicTacToeGameOverPush.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {proto.ITicTacToeGameOverPush} message TicTacToeGameOverPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeGameOverPush.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.roomId);
            if (message.winnerPiece != null && Object.hasOwnProperty.call(message, "winnerPiece"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.winnerPiece);
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.winnerPlayerId);
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.reason);
            if (message.winningLine != null && message.winningLine.length) {
                writer.uint32(/* id 5, wireType 2 =*/42).fork();
                for (let i = 0; i < message.winningLine.length; ++i)
                    writer.int32(message.winningLine[i]);
                writer.ldelim();
            }
            if (message.totalMoves != null && Object.hasOwnProperty.call(message, "totalMoves"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.totalMoves);
            if (message.endedAtMillis != null && Object.hasOwnProperty.call(message, "endedAtMillis"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.endedAtMillis);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeGameOverPush message, length delimited. Does not implicitly {@link proto.TicTacToeGameOverPush.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {proto.ITicTacToeGameOverPush} message TicTacToeGameOverPush message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeGameOverPush.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeGameOverPush message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeGameOverPush} TicTacToeGameOverPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeGameOverPush.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeGameOverPush();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.roomId = reader.int64();
                        break;
                    }
                case 2: {
                        message.winnerPiece = reader.int32();
                        break;
                    }
                case 3: {
                        message.winnerPlayerId = reader.int64();
                        break;
                    }
                case 4: {
                        message.reason = reader.int32();
                        break;
                    }
                case 5: {
                        if (!(message.winningLine && message.winningLine.length))
                            message.winningLine = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.winningLine.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.winningLine.push(reader.int32());
                        break;
                    }
                case 6: {
                        message.totalMoves = reader.int32();
                        break;
                    }
                case 7: {
                        message.endedAtMillis = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeGameOverPush message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeGameOverPush} TicTacToeGameOverPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeGameOverPush.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeGameOverPush message.
         * @function verify
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeGameOverPush.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId) && !(message.roomId && $util.isInteger(message.roomId.low) && $util.isInteger(message.roomId.high)))
                    return "roomId: integer|Long expected";
            if (message.winnerPiece != null && Object.hasOwnProperty.call(message, "winnerPiece"))
                switch (message.winnerPiece) {
                default:
                    return "winnerPiece: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                if (!$util.isInteger(message.winnerPlayerId) && !(message.winnerPlayerId && $util.isInteger(message.winnerPlayerId.low) && $util.isInteger(message.winnerPlayerId.high)))
                    return "winnerPlayerId: integer|Long expected";
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                switch (message.reason) {
                default:
                    return "reason: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.winningLine != null && Object.hasOwnProperty.call(message, "winningLine")) {
                if (!Array.isArray(message.winningLine))
                    return "winningLine: array expected";
                for (let i = 0; i < message.winningLine.length; ++i)
                    if (!$util.isInteger(message.winningLine[i]))
                        return "winningLine: integer[] expected";
            }
            if (message.totalMoves != null && Object.hasOwnProperty.call(message, "totalMoves"))
                if (!$util.isInteger(message.totalMoves))
                    return "totalMoves: integer expected";
            if (message.endedAtMillis != null && Object.hasOwnProperty.call(message, "endedAtMillis"))
                if (!$util.isInteger(message.endedAtMillis) && !(message.endedAtMillis && $util.isInteger(message.endedAtMillis.low) && $util.isInteger(message.endedAtMillis.high)))
                    return "endedAtMillis: integer|Long expected";
            return null;
        };

        /**
         * Creates a TicTacToeGameOverPush message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeGameOverPush} TicTacToeGameOverPush
         */
        TicTacToeGameOverPush.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeGameOverPush)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeGameOverPush: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeGameOverPush();
            if (object.roomId != null)
                if ($util.Long)
                    message.roomId = $util.Long.fromValue(object.roomId, false);
                else if (typeof object.roomId === "string")
                    message.roomId = parseInt(object.roomId, 10);
                else if (typeof object.roomId === "number")
                    message.roomId = object.roomId;
                else if (typeof object.roomId === "object")
                    message.roomId = new $util.LongBits(object.roomId.low >>> 0, object.roomId.high >>> 0).toNumber();
            switch (object.winnerPiece) {
            default:
                if (typeof object.winnerPiece === "number") {
                    message.winnerPiece = object.winnerPiece;
                    break;
                }
                break;
            case "PieceNone":
            case 0:
                message.winnerPiece = 0;
                break;
            case "PieceX":
            case 1:
                message.winnerPiece = 1;
                break;
            case "PieceO":
            case 2:
                message.winnerPiece = 2;
                break;
            }
            if (object.winnerPlayerId != null)
                if ($util.Long)
                    message.winnerPlayerId = $util.Long.fromValue(object.winnerPlayerId, false);
                else if (typeof object.winnerPlayerId === "string")
                    message.winnerPlayerId = parseInt(object.winnerPlayerId, 10);
                else if (typeof object.winnerPlayerId === "number")
                    message.winnerPlayerId = object.winnerPlayerId;
                else if (typeof object.winnerPlayerId === "object")
                    message.winnerPlayerId = new $util.LongBits(object.winnerPlayerId.low >>> 0, object.winnerPlayerId.high >>> 0).toNumber();
            switch (object.reason) {
            default:
                if (typeof object.reason === "number") {
                    message.reason = object.reason;
                    break;
                }
                break;
            case "ReasonUnknown":
            case 0:
                message.reason = 0;
                break;
            case "ReasonThreeInRow":
            case 1:
                message.reason = 1;
                break;
            case "ReasonBoardFull":
            case 2:
                message.reason = 2;
                break;
            case "ReasonResign":
            case 3:
                message.reason = 3;
                break;
            case "ReasonDrawAgreed":
            case 4:
                message.reason = 4;
                break;
            }
            if (object.winningLine) {
                if (!Array.isArray(object.winningLine))
                    throw TypeError(".proto.TicTacToeGameOverPush.winningLine: array expected");
                message.winningLine = [];
                for (let i = 0; i < object.winningLine.length; ++i)
                    message.winningLine[i] = object.winningLine[i] | 0;
            }
            if (object.totalMoves != null)
                message.totalMoves = object.totalMoves | 0;
            if (object.endedAtMillis != null)
                if ($util.Long)
                    message.endedAtMillis = $util.Long.fromValue(object.endedAtMillis, false);
                else if (typeof object.endedAtMillis === "string")
                    message.endedAtMillis = parseInt(object.endedAtMillis, 10);
                else if (typeof object.endedAtMillis === "number")
                    message.endedAtMillis = object.endedAtMillis;
                else if (typeof object.endedAtMillis === "object")
                    message.endedAtMillis = new $util.LongBits(object.endedAtMillis.low >>> 0, object.endedAtMillis.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeGameOverPush message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {proto.TicTacToeGameOverPush} message TicTacToeGameOverPush
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeGameOverPush.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.winningLine = [];
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.roomId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.roomId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.winnerPiece = options.enums === String ? "PieceNone" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.winnerPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.winnerPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.reason = options.enums === String ? "ReasonUnknown" : 0;
                object.totalMoves = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.endedAtMillis = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.endedAtMillis = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.roomId = typeof message.roomId === "number" ? BigInt(message.roomId) : $util.Long.fromBits(message.roomId.low >>> 0, message.roomId.high >>> 0, false).toBigInt();
                else if (typeof message.roomId === "number")
                    object.roomId = options.longs === String ? String(message.roomId) : message.roomId;
                else
                    object.roomId = options.longs === String ? $util.Long.prototype.toString.call(message.roomId) : options.longs === Number ? new $util.LongBits(message.roomId.low >>> 0, message.roomId.high >>> 0).toNumber() : message.roomId;
            if (message.winnerPiece != null && Object.hasOwnProperty.call(message, "winnerPiece"))
                object.winnerPiece = options.enums === String ? $root.proto.TicTacToePiece[message.winnerPiece] === undefined ? message.winnerPiece : $root.proto.TicTacToePiece[message.winnerPiece] : message.winnerPiece;
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.winnerPlayerId = typeof message.winnerPlayerId === "number" ? BigInt(message.winnerPlayerId) : $util.Long.fromBits(message.winnerPlayerId.low >>> 0, message.winnerPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.winnerPlayerId === "number")
                    object.winnerPlayerId = options.longs === String ? String(message.winnerPlayerId) : message.winnerPlayerId;
                else
                    object.winnerPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.winnerPlayerId) : options.longs === Number ? new $util.LongBits(message.winnerPlayerId.low >>> 0, message.winnerPlayerId.high >>> 0).toNumber() : message.winnerPlayerId;
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                object.reason = options.enums === String ? $root.proto.TicTacToeGameOverReason[message.reason] === undefined ? message.reason : $root.proto.TicTacToeGameOverReason[message.reason] : message.reason;
            if (message.winningLine && message.winningLine.length) {
                object.winningLine = [];
                for (let j = 0; j < message.winningLine.length; ++j)
                    object.winningLine[j] = message.winningLine[j];
            }
            if (message.totalMoves != null && Object.hasOwnProperty.call(message, "totalMoves"))
                object.totalMoves = message.totalMoves;
            if (message.endedAtMillis != null && Object.hasOwnProperty.call(message, "endedAtMillis"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.endedAtMillis = typeof message.endedAtMillis === "number" ? BigInt(message.endedAtMillis) : $util.Long.fromBits(message.endedAtMillis.low >>> 0, message.endedAtMillis.high >>> 0, false).toBigInt();
                else if (typeof message.endedAtMillis === "number")
                    object.endedAtMillis = options.longs === String ? String(message.endedAtMillis) : message.endedAtMillis;
                else
                    object.endedAtMillis = options.longs === String ? $util.Long.prototype.toString.call(message.endedAtMillis) : options.longs === Number ? new $util.LongBits(message.endedAtMillis.low >>> 0, message.endedAtMillis.high >>> 0).toNumber() : message.endedAtMillis;
            return object;
        };

        /**
         * Converts this TicTacToeGameOverPush to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeGameOverPush
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeGameOverPush.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeGameOverPush
         * @function getTypeUrl
         * @memberof proto.TicTacToeGameOverPush
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeGameOverPush.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeGameOverPush";
        };

        return TicTacToeGameOverPush;
    })();

    /**
     * TicTacToePiece enum.
     * @name proto.TicTacToePiece
     * @enum {number}
     * @property {number} PieceNone=0 PieceNone value
     * @property {number} PieceX=1 PieceX value
     * @property {number} PieceO=2 PieceO value
     */
    proto.TicTacToePiece = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "PieceNone"] = 0;
        values[valuesById[1] = "PieceX"] = 1;
        values[valuesById[2] = "PieceO"] = 2;
        return values;
    })();

    /**
     * TicTacToeGameOverReason enum.
     * @name proto.TicTacToeGameOverReason
     * @enum {number}
     * @property {number} ReasonUnknown=0 ReasonUnknown value
     * @property {number} ReasonThreeInRow=1 ReasonThreeInRow value
     * @property {number} ReasonBoardFull=2 ReasonBoardFull value
     * @property {number} ReasonResign=3 ReasonResign value
     * @property {number} ReasonDrawAgreed=4 ReasonDrawAgreed value
     */
    proto.TicTacToeGameOverReason = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ReasonUnknown"] = 0;
        values[valuesById[1] = "ReasonThreeInRow"] = 1;
        values[valuesById[2] = "ReasonBoardFull"] = 2;
        values[valuesById[3] = "ReasonResign"] = 3;
        values[valuesById[4] = "ReasonDrawAgreed"] = 4;
        return values;
    })();

    proto.TicTacToePlayerInfo = (function() {

        /**
         * Properties of a TicTacToePlayerInfo.
         * @memberof proto
         * @interface ITicTacToePlayerInfo
         * @property {number|Long|null} [playerId] TicTacToePlayerInfo playerId
         * @property {string|null} [nickname] TicTacToePlayerInfo nickname
         * @property {proto.TicTacToePiece|null} [piece] TicTacToePlayerInfo piece
         * @property {boolean|null} [online] TicTacToePlayerInfo online
         */

        /**
         * Constructs a new TicTacToePlayerInfo.
         * @memberof proto
         * @classdesc Represents a TicTacToePlayerInfo.
         * @implements ITicTacToePlayerInfo
         * @constructor
         * @param {proto.ITicTacToePlayerInfo=} [properties] Properties to set
         */
        function TicTacToePlayerInfo(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToePlayerInfo playerId.
         * @member {number|Long} playerId
         * @memberof proto.TicTacToePlayerInfo
         * @instance
         */
        TicTacToePlayerInfo.prototype.playerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToePlayerInfo nickname.
         * @member {string} nickname
         * @memberof proto.TicTacToePlayerInfo
         * @instance
         */
        TicTacToePlayerInfo.prototype.nickname = "";

        /**
         * TicTacToePlayerInfo piece.
         * @member {proto.TicTacToePiece} piece
         * @memberof proto.TicTacToePlayerInfo
         * @instance
         */
        TicTacToePlayerInfo.prototype.piece = 0;

        /**
         * TicTacToePlayerInfo online.
         * @member {boolean} online
         * @memberof proto.TicTacToePlayerInfo
         * @instance
         */
        TicTacToePlayerInfo.prototype.online = false;

        /**
         * Creates a new TicTacToePlayerInfo instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {proto.ITicTacToePlayerInfo=} [properties] Properties to set
         * @returns {proto.TicTacToePlayerInfo} TicTacToePlayerInfo instance
         */
        TicTacToePlayerInfo.create = function create(properties) {
            return new TicTacToePlayerInfo(properties);
        };

        /**
         * Encodes the specified TicTacToePlayerInfo message. Does not implicitly {@link proto.TicTacToePlayerInfo.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {proto.ITicTacToePlayerInfo} message TicTacToePlayerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToePlayerInfo.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.playerId);
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.nickname);
            if (message.piece != null && Object.hasOwnProperty.call(message, "piece"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.piece);
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.online);
            return writer;
        };

        /**
         * Encodes the specified TicTacToePlayerInfo message, length delimited. Does not implicitly {@link proto.TicTacToePlayerInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {proto.ITicTacToePlayerInfo} message TicTacToePlayerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToePlayerInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToePlayerInfo message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToePlayerInfo} TicTacToePlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToePlayerInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToePlayerInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.playerId = reader.int64();
                        break;
                    }
                case 2: {
                        message.nickname = reader.string();
                        break;
                    }
                case 3: {
                        message.piece = reader.int32();
                        break;
                    }
                case 4: {
                        message.online = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToePlayerInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToePlayerInfo} TicTacToePlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToePlayerInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToePlayerInfo message.
         * @function verify
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToePlayerInfo.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (!$util.isInteger(message.playerId) && !(message.playerId && $util.isInteger(message.playerId.low) && $util.isInteger(message.playerId.high)))
                    return "playerId: integer|Long expected";
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                if (!$util.isString(message.nickname))
                    return "nickname: string expected";
            if (message.piece != null && Object.hasOwnProperty.call(message, "piece"))
                switch (message.piece) {
                default:
                    return "piece: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                if (typeof message.online !== "boolean")
                    return "online: boolean expected";
            return null;
        };

        /**
         * Creates a TicTacToePlayerInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToePlayerInfo} TicTacToePlayerInfo
         */
        TicTacToePlayerInfo.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToePlayerInfo)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToePlayerInfo: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToePlayerInfo();
            if (object.playerId != null)
                if ($util.Long)
                    message.playerId = $util.Long.fromValue(object.playerId, false);
                else if (typeof object.playerId === "string")
                    message.playerId = parseInt(object.playerId, 10);
                else if (typeof object.playerId === "number")
                    message.playerId = object.playerId;
                else if (typeof object.playerId === "object")
                    message.playerId = new $util.LongBits(object.playerId.low >>> 0, object.playerId.high >>> 0).toNumber();
            if (object.nickname != null)
                message.nickname = String(object.nickname);
            switch (object.piece) {
            default:
                if (typeof object.piece === "number") {
                    message.piece = object.piece;
                    break;
                }
                break;
            case "PieceNone":
            case 0:
                message.piece = 0;
                break;
            case "PieceX":
            case 1:
                message.piece = 1;
                break;
            case "PieceO":
            case 2:
                message.piece = 2;
                break;
            }
            if (object.online != null)
                message.online = Boolean(object.online);
            return message;
        };

        /**
         * Creates a plain object from a TicTacToePlayerInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {proto.TicTacToePlayerInfo} message TicTacToePlayerInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToePlayerInfo.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.playerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.playerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.nickname = "";
                object.piece = options.enums === String ? "PieceNone" : 0;
                object.online = false;
            }
            if (message.playerId != null && Object.hasOwnProperty.call(message, "playerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.playerId = typeof message.playerId === "number" ? BigInt(message.playerId) : $util.Long.fromBits(message.playerId.low >>> 0, message.playerId.high >>> 0, false).toBigInt();
                else if (typeof message.playerId === "number")
                    object.playerId = options.longs === String ? String(message.playerId) : message.playerId;
                else
                    object.playerId = options.longs === String ? $util.Long.prototype.toString.call(message.playerId) : options.longs === Number ? new $util.LongBits(message.playerId.low >>> 0, message.playerId.high >>> 0).toNumber() : message.playerId;
            if (message.nickname != null && Object.hasOwnProperty.call(message, "nickname"))
                object.nickname = message.nickname;
            if (message.piece != null && Object.hasOwnProperty.call(message, "piece"))
                object.piece = options.enums === String ? $root.proto.TicTacToePiece[message.piece] === undefined ? message.piece : $root.proto.TicTacToePiece[message.piece] : message.piece;
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                object.online = message.online;
            return object;
        };

        /**
         * Converts this TicTacToePlayerInfo to JSON.
         * @function toJSON
         * @memberof proto.TicTacToePlayerInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToePlayerInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToePlayerInfo
         * @function getTypeUrl
         * @memberof proto.TicTacToePlayerInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToePlayerInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToePlayerInfo";
        };

        return TicTacToePlayerInfo;
    })();

    proto.TicTacToeRecordBrief = (function() {

        /**
         * Properties of a TicTacToeRecordBrief.
         * @memberof proto
         * @interface ITicTacToeRecordBrief
         * @property {number|Long|null} [recordId] TicTacToeRecordBrief recordId
         * @property {number|Long|null} [xPlayerId] TicTacToeRecordBrief xPlayerId
         * @property {string|null} [xNickname] TicTacToeRecordBrief xNickname
         * @property {number|Long|null} [oPlayerId] TicTacToeRecordBrief oPlayerId
         * @property {string|null} [oNickname] TicTacToeRecordBrief oNickname
         * @property {number|Long|null} [winnerPlayerId] TicTacToeRecordBrief winnerPlayerId
         * @property {proto.TicTacToePiece|null} [winnerPiece] TicTacToeRecordBrief winnerPiece
         * @property {proto.TicTacToeGameOverReason|null} [reason] TicTacToeRecordBrief reason
         * @property {number|null} [totalMoves] TicTacToeRecordBrief totalMoves
         * @property {number|Long|null} [startedAtMillis] TicTacToeRecordBrief startedAtMillis
         * @property {number|Long|null} [endedAtMillis] TicTacToeRecordBrief endedAtMillis
         */

        /**
         * Constructs a new TicTacToeRecordBrief.
         * @memberof proto
         * @classdesc Represents a TicTacToeRecordBrief.
         * @implements ITicTacToeRecordBrief
         * @constructor
         * @param {proto.ITicTacToeRecordBrief=} [properties] Properties to set
         */
        function TicTacToeRecordBrief(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TicTacToeRecordBrief recordId.
         * @member {number|Long} recordId
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.recordId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeRecordBrief xPlayerId.
         * @member {number|Long} xPlayerId
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.xPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeRecordBrief xNickname.
         * @member {string} xNickname
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.xNickname = "";

        /**
         * TicTacToeRecordBrief oPlayerId.
         * @member {number|Long} oPlayerId
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.oPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeRecordBrief oNickname.
         * @member {string} oNickname
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.oNickname = "";

        /**
         * TicTacToeRecordBrief winnerPlayerId.
         * @member {number|Long} winnerPlayerId
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.winnerPlayerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeRecordBrief winnerPiece.
         * @member {proto.TicTacToePiece} winnerPiece
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.winnerPiece = 0;

        /**
         * TicTacToeRecordBrief reason.
         * @member {proto.TicTacToeGameOverReason} reason
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.reason = 0;

        /**
         * TicTacToeRecordBrief totalMoves.
         * @member {number} totalMoves
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.totalMoves = 0;

        /**
         * TicTacToeRecordBrief startedAtMillis.
         * @member {number|Long} startedAtMillis
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.startedAtMillis = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TicTacToeRecordBrief endedAtMillis.
         * @member {number|Long} endedAtMillis
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         */
        TicTacToeRecordBrief.prototype.endedAtMillis = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new TicTacToeRecordBrief instance using the specified properties.
         * @function create
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {proto.ITicTacToeRecordBrief=} [properties] Properties to set
         * @returns {proto.TicTacToeRecordBrief} TicTacToeRecordBrief instance
         */
        TicTacToeRecordBrief.create = function create(properties) {
            return new TicTacToeRecordBrief(properties);
        };

        /**
         * Encodes the specified TicTacToeRecordBrief message. Does not implicitly {@link proto.TicTacToeRecordBrief.verify|verify} messages.
         * @function encode
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {proto.ITicTacToeRecordBrief} message TicTacToeRecordBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRecordBrief.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.recordId != null && Object.hasOwnProperty.call(message, "recordId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.recordId);
            if (message.xPlayerId != null && Object.hasOwnProperty.call(message, "xPlayerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.xPlayerId);
            if (message.xNickname != null && Object.hasOwnProperty.call(message, "xNickname"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.xNickname);
            if (message.oPlayerId != null && Object.hasOwnProperty.call(message, "oPlayerId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.oPlayerId);
            if (message.oNickname != null && Object.hasOwnProperty.call(message, "oNickname"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.oNickname);
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.winnerPlayerId);
            if (message.winnerPiece != null && Object.hasOwnProperty.call(message, "winnerPiece"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.winnerPiece);
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.reason);
            if (message.totalMoves != null && Object.hasOwnProperty.call(message, "totalMoves"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.totalMoves);
            if (message.startedAtMillis != null && Object.hasOwnProperty.call(message, "startedAtMillis"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.startedAtMillis);
            if (message.endedAtMillis != null && Object.hasOwnProperty.call(message, "endedAtMillis"))
                writer.uint32(/* id 11, wireType 0 =*/88).int64(message.endedAtMillis);
            return writer;
        };

        /**
         * Encodes the specified TicTacToeRecordBrief message, length delimited. Does not implicitly {@link proto.TicTacToeRecordBrief.verify|verify} messages.
         * @function encodeDelimited
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {proto.ITicTacToeRecordBrief} message TicTacToeRecordBrief message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TicTacToeRecordBrief.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a TicTacToeRecordBrief message from the specified reader or buffer.
         * @function decode
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {proto.TicTacToeRecordBrief} TicTacToeRecordBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRecordBrief.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.proto.TicTacToeRecordBrief();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.recordId = reader.int64();
                        break;
                    }
                case 2: {
                        message.xPlayerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.xNickname = reader.string();
                        break;
                    }
                case 4: {
                        message.oPlayerId = reader.int64();
                        break;
                    }
                case 5: {
                        message.oNickname = reader.string();
                        break;
                    }
                case 6: {
                        message.winnerPlayerId = reader.int64();
                        break;
                    }
                case 7: {
                        message.winnerPiece = reader.int32();
                        break;
                    }
                case 8: {
                        message.reason = reader.int32();
                        break;
                    }
                case 9: {
                        message.totalMoves = reader.int32();
                        break;
                    }
                case 10: {
                        message.startedAtMillis = reader.int64();
                        break;
                    }
                case 11: {
                        message.endedAtMillis = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Decodes a TicTacToeRecordBrief message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {proto.TicTacToeRecordBrief} TicTacToeRecordBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TicTacToeRecordBrief.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TicTacToeRecordBrief message.
         * @function verify
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TicTacToeRecordBrief.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.recordId != null && Object.hasOwnProperty.call(message, "recordId"))
                if (!$util.isInteger(message.recordId) && !(message.recordId && $util.isInteger(message.recordId.low) && $util.isInteger(message.recordId.high)))
                    return "recordId: integer|Long expected";
            if (message.xPlayerId != null && Object.hasOwnProperty.call(message, "xPlayerId"))
                if (!$util.isInteger(message.xPlayerId) && !(message.xPlayerId && $util.isInteger(message.xPlayerId.low) && $util.isInteger(message.xPlayerId.high)))
                    return "xPlayerId: integer|Long expected";
            if (message.xNickname != null && Object.hasOwnProperty.call(message, "xNickname"))
                if (!$util.isString(message.xNickname))
                    return "xNickname: string expected";
            if (message.oPlayerId != null && Object.hasOwnProperty.call(message, "oPlayerId"))
                if (!$util.isInteger(message.oPlayerId) && !(message.oPlayerId && $util.isInteger(message.oPlayerId.low) && $util.isInteger(message.oPlayerId.high)))
                    return "oPlayerId: integer|Long expected";
            if (message.oNickname != null && Object.hasOwnProperty.call(message, "oNickname"))
                if (!$util.isString(message.oNickname))
                    return "oNickname: string expected";
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                if (!$util.isInteger(message.winnerPlayerId) && !(message.winnerPlayerId && $util.isInteger(message.winnerPlayerId.low) && $util.isInteger(message.winnerPlayerId.high)))
                    return "winnerPlayerId: integer|Long expected";
            if (message.winnerPiece != null && Object.hasOwnProperty.call(message, "winnerPiece"))
                switch (message.winnerPiece) {
                default:
                    return "winnerPiece: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                switch (message.reason) {
                default:
                    return "reason: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.totalMoves != null && Object.hasOwnProperty.call(message, "totalMoves"))
                if (!$util.isInteger(message.totalMoves))
                    return "totalMoves: integer expected";
            if (message.startedAtMillis != null && Object.hasOwnProperty.call(message, "startedAtMillis"))
                if (!$util.isInteger(message.startedAtMillis) && !(message.startedAtMillis && $util.isInteger(message.startedAtMillis.low) && $util.isInteger(message.startedAtMillis.high)))
                    return "startedAtMillis: integer|Long expected";
            if (message.endedAtMillis != null && Object.hasOwnProperty.call(message, "endedAtMillis"))
                if (!$util.isInteger(message.endedAtMillis) && !(message.endedAtMillis && $util.isInteger(message.endedAtMillis.low) && $util.isInteger(message.endedAtMillis.high)))
                    return "endedAtMillis: integer|Long expected";
            return null;
        };

        /**
         * Creates a TicTacToeRecordBrief message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {proto.TicTacToeRecordBrief} TicTacToeRecordBrief
         */
        TicTacToeRecordBrief.fromObject = function fromObject(object, long) {
            if (object instanceof $root.proto.TicTacToeRecordBrief)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".proto.TicTacToeRecordBrief: object expected");
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let message = new $root.proto.TicTacToeRecordBrief();
            if (object.recordId != null)
                if ($util.Long)
                    message.recordId = $util.Long.fromValue(object.recordId, false);
                else if (typeof object.recordId === "string")
                    message.recordId = parseInt(object.recordId, 10);
                else if (typeof object.recordId === "number")
                    message.recordId = object.recordId;
                else if (typeof object.recordId === "object")
                    message.recordId = new $util.LongBits(object.recordId.low >>> 0, object.recordId.high >>> 0).toNumber();
            if (object.xPlayerId != null)
                if ($util.Long)
                    message.xPlayerId = $util.Long.fromValue(object.xPlayerId, false);
                else if (typeof object.xPlayerId === "string")
                    message.xPlayerId = parseInt(object.xPlayerId, 10);
                else if (typeof object.xPlayerId === "number")
                    message.xPlayerId = object.xPlayerId;
                else if (typeof object.xPlayerId === "object")
                    message.xPlayerId = new $util.LongBits(object.xPlayerId.low >>> 0, object.xPlayerId.high >>> 0).toNumber();
            if (object.xNickname != null)
                message.xNickname = String(object.xNickname);
            if (object.oPlayerId != null)
                if ($util.Long)
                    message.oPlayerId = $util.Long.fromValue(object.oPlayerId, false);
                else if (typeof object.oPlayerId === "string")
                    message.oPlayerId = parseInt(object.oPlayerId, 10);
                else if (typeof object.oPlayerId === "number")
                    message.oPlayerId = object.oPlayerId;
                else if (typeof object.oPlayerId === "object")
                    message.oPlayerId = new $util.LongBits(object.oPlayerId.low >>> 0, object.oPlayerId.high >>> 0).toNumber();
            if (object.oNickname != null)
                message.oNickname = String(object.oNickname);
            if (object.winnerPlayerId != null)
                if ($util.Long)
                    message.winnerPlayerId = $util.Long.fromValue(object.winnerPlayerId, false);
                else if (typeof object.winnerPlayerId === "string")
                    message.winnerPlayerId = parseInt(object.winnerPlayerId, 10);
                else if (typeof object.winnerPlayerId === "number")
                    message.winnerPlayerId = object.winnerPlayerId;
                else if (typeof object.winnerPlayerId === "object")
                    message.winnerPlayerId = new $util.LongBits(object.winnerPlayerId.low >>> 0, object.winnerPlayerId.high >>> 0).toNumber();
            switch (object.winnerPiece) {
            default:
                if (typeof object.winnerPiece === "number") {
                    message.winnerPiece = object.winnerPiece;
                    break;
                }
                break;
            case "PieceNone":
            case 0:
                message.winnerPiece = 0;
                break;
            case "PieceX":
            case 1:
                message.winnerPiece = 1;
                break;
            case "PieceO":
            case 2:
                message.winnerPiece = 2;
                break;
            }
            switch (object.reason) {
            default:
                if (typeof object.reason === "number") {
                    message.reason = object.reason;
                    break;
                }
                break;
            case "ReasonUnknown":
            case 0:
                message.reason = 0;
                break;
            case "ReasonThreeInRow":
            case 1:
                message.reason = 1;
                break;
            case "ReasonBoardFull":
            case 2:
                message.reason = 2;
                break;
            case "ReasonResign":
            case 3:
                message.reason = 3;
                break;
            case "ReasonDrawAgreed":
            case 4:
                message.reason = 4;
                break;
            }
            if (object.totalMoves != null)
                message.totalMoves = object.totalMoves | 0;
            if (object.startedAtMillis != null)
                if ($util.Long)
                    message.startedAtMillis = $util.Long.fromValue(object.startedAtMillis, false);
                else if (typeof object.startedAtMillis === "string")
                    message.startedAtMillis = parseInt(object.startedAtMillis, 10);
                else if (typeof object.startedAtMillis === "number")
                    message.startedAtMillis = object.startedAtMillis;
                else if (typeof object.startedAtMillis === "object")
                    message.startedAtMillis = new $util.LongBits(object.startedAtMillis.low >>> 0, object.startedAtMillis.high >>> 0).toNumber();
            if (object.endedAtMillis != null)
                if ($util.Long)
                    message.endedAtMillis = $util.Long.fromValue(object.endedAtMillis, false);
                else if (typeof object.endedAtMillis === "string")
                    message.endedAtMillis = parseInt(object.endedAtMillis, 10);
                else if (typeof object.endedAtMillis === "number")
                    message.endedAtMillis = object.endedAtMillis;
                else if (typeof object.endedAtMillis === "object")
                    message.endedAtMillis = new $util.LongBits(object.endedAtMillis.low >>> 0, object.endedAtMillis.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a TicTacToeRecordBrief message. Also converts values to other types if specified.
         * @function toObject
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {proto.TicTacToeRecordBrief} message TicTacToeRecordBrief
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TicTacToeRecordBrief.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.recordId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.recordId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.xPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.xPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.xNickname = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.oPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.oPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.oNickname = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.winnerPlayerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.winnerPlayerId = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                object.winnerPiece = options.enums === String ? "PieceNone" : 0;
                object.reason = options.enums === String ? "ReasonUnknown" : 0;
                object.totalMoves = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.startedAtMillis = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.startedAtMillis = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.endedAtMillis = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.endedAtMillis = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.recordId != null && Object.hasOwnProperty.call(message, "recordId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.recordId = typeof message.recordId === "number" ? BigInt(message.recordId) : $util.Long.fromBits(message.recordId.low >>> 0, message.recordId.high >>> 0, false).toBigInt();
                else if (typeof message.recordId === "number")
                    object.recordId = options.longs === String ? String(message.recordId) : message.recordId;
                else
                    object.recordId = options.longs === String ? $util.Long.prototype.toString.call(message.recordId) : options.longs === Number ? new $util.LongBits(message.recordId.low >>> 0, message.recordId.high >>> 0).toNumber() : message.recordId;
            if (message.xPlayerId != null && Object.hasOwnProperty.call(message, "xPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.xPlayerId = typeof message.xPlayerId === "number" ? BigInt(message.xPlayerId) : $util.Long.fromBits(message.xPlayerId.low >>> 0, message.xPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.xPlayerId === "number")
                    object.xPlayerId = options.longs === String ? String(message.xPlayerId) : message.xPlayerId;
                else
                    object.xPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.xPlayerId) : options.longs === Number ? new $util.LongBits(message.xPlayerId.low >>> 0, message.xPlayerId.high >>> 0).toNumber() : message.xPlayerId;
            if (message.xNickname != null && Object.hasOwnProperty.call(message, "xNickname"))
                object.xNickname = message.xNickname;
            if (message.oPlayerId != null && Object.hasOwnProperty.call(message, "oPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.oPlayerId = typeof message.oPlayerId === "number" ? BigInt(message.oPlayerId) : $util.Long.fromBits(message.oPlayerId.low >>> 0, message.oPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.oPlayerId === "number")
                    object.oPlayerId = options.longs === String ? String(message.oPlayerId) : message.oPlayerId;
                else
                    object.oPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.oPlayerId) : options.longs === Number ? new $util.LongBits(message.oPlayerId.low >>> 0, message.oPlayerId.high >>> 0).toNumber() : message.oPlayerId;
            if (message.oNickname != null && Object.hasOwnProperty.call(message, "oNickname"))
                object.oNickname = message.oNickname;
            if (message.winnerPlayerId != null && Object.hasOwnProperty.call(message, "winnerPlayerId"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.winnerPlayerId = typeof message.winnerPlayerId === "number" ? BigInt(message.winnerPlayerId) : $util.Long.fromBits(message.winnerPlayerId.low >>> 0, message.winnerPlayerId.high >>> 0, false).toBigInt();
                else if (typeof message.winnerPlayerId === "number")
                    object.winnerPlayerId = options.longs === String ? String(message.winnerPlayerId) : message.winnerPlayerId;
                else
                    object.winnerPlayerId = options.longs === String ? $util.Long.prototype.toString.call(message.winnerPlayerId) : options.longs === Number ? new $util.LongBits(message.winnerPlayerId.low >>> 0, message.winnerPlayerId.high >>> 0).toNumber() : message.winnerPlayerId;
            if (message.winnerPiece != null && Object.hasOwnProperty.call(message, "winnerPiece"))
                object.winnerPiece = options.enums === String ? $root.proto.TicTacToePiece[message.winnerPiece] === undefined ? message.winnerPiece : $root.proto.TicTacToePiece[message.winnerPiece] : message.winnerPiece;
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                object.reason = options.enums === String ? $root.proto.TicTacToeGameOverReason[message.reason] === undefined ? message.reason : $root.proto.TicTacToeGameOverReason[message.reason] : message.reason;
            if (message.totalMoves != null && Object.hasOwnProperty.call(message, "totalMoves"))
                object.totalMoves = message.totalMoves;
            if (message.startedAtMillis != null && Object.hasOwnProperty.call(message, "startedAtMillis"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.startedAtMillis = typeof message.startedAtMillis === "number" ? BigInt(message.startedAtMillis) : $util.Long.fromBits(message.startedAtMillis.low >>> 0, message.startedAtMillis.high >>> 0, false).toBigInt();
                else if (typeof message.startedAtMillis === "number")
                    object.startedAtMillis = options.longs === String ? String(message.startedAtMillis) : message.startedAtMillis;
                else
                    object.startedAtMillis = options.longs === String ? $util.Long.prototype.toString.call(message.startedAtMillis) : options.longs === Number ? new $util.LongBits(message.startedAtMillis.low >>> 0, message.startedAtMillis.high >>> 0).toNumber() : message.startedAtMillis;
            if (message.endedAtMillis != null && Object.hasOwnProperty.call(message, "endedAtMillis"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.endedAtMillis = typeof message.endedAtMillis === "number" ? BigInt(message.endedAtMillis) : $util.Long.fromBits(message.endedAtMillis.low >>> 0, message.endedAtMillis.high >>> 0, false).toBigInt();
                else if (typeof message.endedAtMillis === "number")
                    object.endedAtMillis = options.longs === String ? String(message.endedAtMillis) : message.endedAtMillis;
                else
                    object.endedAtMillis = options.longs === String ? $util.Long.prototype.toString.call(message.endedAtMillis) : options.longs === Number ? new $util.LongBits(message.endedAtMillis.low >>> 0, message.endedAtMillis.high >>> 0).toNumber() : message.endedAtMillis;
            return object;
        };

        /**
         * Converts this TicTacToeRecordBrief to JSON.
         * @function toJSON
         * @memberof proto.TicTacToeRecordBrief
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TicTacToeRecordBrief.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TicTacToeRecordBrief
         * @function getTypeUrl
         * @memberof proto.TicTacToeRecordBrief
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TicTacToeRecordBrief.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/proto.TicTacToeRecordBrief";
        };

        return TicTacToeRecordBrief;
    })();

    return proto;
})();

export { $root as default };
