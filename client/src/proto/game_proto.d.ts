import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace proto. */
export namespace proto {

    /** Properties of a ChatSendReq. */
    interface IChatSendReq {

        /** ChatSendReq channel */
        channel?: (proto.ChatChannel|null);

        /** ChatSendReq content */
        content?: (string|null);
    }

    /** Represents a ChatSendReq. */
    class ChatSendReq implements IChatSendReq {

        /**
         * Constructs a new ChatSendReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IChatSendReq);

        /** ChatSendReq channel. */
        public channel: proto.ChatChannel;

        /** ChatSendReq content. */
        public content: string;

        /**
         * Creates a new ChatSendReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatSendReq instance
         */
        public static create(properties?: proto.IChatSendReq): proto.ChatSendReq;

        /**
         * Encodes the specified ChatSendReq message. Does not implicitly {@link proto.ChatSendReq.verify|verify} messages.
         * @param message ChatSendReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IChatSendReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatSendReq message, length delimited. Does not implicitly {@link proto.ChatSendReq.verify|verify} messages.
         * @param message ChatSendReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IChatSendReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatSendReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatSendReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.ChatSendReq;

        /**
         * Decodes a ChatSendReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatSendReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.ChatSendReq;

        /**
         * Verifies a ChatSendReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatSendReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatSendReq
         */
        public static fromObject(object: { [k: string]: any }): proto.ChatSendReq;

        /**
         * Creates a plain object from a ChatSendReq message. Also converts values to other types if specified.
         * @param message ChatSendReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.ChatSendReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatSendReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatSendReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ChatSendResp. */
    interface IChatSendResp {

        /** ChatSendResp code */
        code?: (proto.ErrorCode|null);
    }

    /** Represents a ChatSendResp. */
    class ChatSendResp implements IChatSendResp {

        /**
         * Constructs a new ChatSendResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IChatSendResp);

        /** ChatSendResp code. */
        public code: proto.ErrorCode;

        /**
         * Creates a new ChatSendResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatSendResp instance
         */
        public static create(properties?: proto.IChatSendResp): proto.ChatSendResp;

        /**
         * Encodes the specified ChatSendResp message. Does not implicitly {@link proto.ChatSendResp.verify|verify} messages.
         * @param message ChatSendResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IChatSendResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatSendResp message, length delimited. Does not implicitly {@link proto.ChatSendResp.verify|verify} messages.
         * @param message ChatSendResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IChatSendResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatSendResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatSendResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.ChatSendResp;

        /**
         * Decodes a ChatSendResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatSendResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.ChatSendResp;

        /**
         * Verifies a ChatSendResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatSendResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatSendResp
         */
        public static fromObject(object: { [k: string]: any }): proto.ChatSendResp;

        /**
         * Creates a plain object from a ChatSendResp message. Also converts values to other types if specified.
         * @param message ChatSendResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.ChatSendResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatSendResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatSendResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ChatHistoryReq. */
    interface IChatHistoryReq {

        /** ChatHistoryReq channel */
        channel?: (proto.ChatChannel|null);
    }

    /** Represents a ChatHistoryReq. */
    class ChatHistoryReq implements IChatHistoryReq {

        /**
         * Constructs a new ChatHistoryReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IChatHistoryReq);

        /** ChatHistoryReq channel. */
        public channel: proto.ChatChannel;

        /**
         * Creates a new ChatHistoryReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatHistoryReq instance
         */
        public static create(properties?: proto.IChatHistoryReq): proto.ChatHistoryReq;

        /**
         * Encodes the specified ChatHistoryReq message. Does not implicitly {@link proto.ChatHistoryReq.verify|verify} messages.
         * @param message ChatHistoryReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IChatHistoryReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatHistoryReq message, length delimited. Does not implicitly {@link proto.ChatHistoryReq.verify|verify} messages.
         * @param message ChatHistoryReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IChatHistoryReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatHistoryReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatHistoryReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.ChatHistoryReq;

        /**
         * Decodes a ChatHistoryReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatHistoryReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.ChatHistoryReq;

        /**
         * Verifies a ChatHistoryReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatHistoryReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatHistoryReq
         */
        public static fromObject(object: { [k: string]: any }): proto.ChatHistoryReq;

        /**
         * Creates a plain object from a ChatHistoryReq message. Also converts values to other types if specified.
         * @param message ChatHistoryReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.ChatHistoryReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatHistoryReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatHistoryReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ChatHistoryResp. */
    interface IChatHistoryResp {

        /** ChatHistoryResp code */
        code?: (proto.ErrorCode|null);

        /** ChatHistoryResp channel */
        channel?: (proto.ChatChannel|null);

        /** ChatHistoryResp messages */
        messages?: (proto.IChatMessage[]|null);
    }

    /** Represents a ChatHistoryResp. */
    class ChatHistoryResp implements IChatHistoryResp {

        /**
         * Constructs a new ChatHistoryResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IChatHistoryResp);

        /** ChatHistoryResp code. */
        public code: proto.ErrorCode;

        /** ChatHistoryResp channel. */
        public channel: proto.ChatChannel;

        /** ChatHistoryResp messages. */
        public messages: proto.IChatMessage[];

        /**
         * Creates a new ChatHistoryResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatHistoryResp instance
         */
        public static create(properties?: proto.IChatHistoryResp): proto.ChatHistoryResp;

        /**
         * Encodes the specified ChatHistoryResp message. Does not implicitly {@link proto.ChatHistoryResp.verify|verify} messages.
         * @param message ChatHistoryResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IChatHistoryResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatHistoryResp message, length delimited. Does not implicitly {@link proto.ChatHistoryResp.verify|verify} messages.
         * @param message ChatHistoryResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IChatHistoryResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatHistoryResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatHistoryResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.ChatHistoryResp;

        /**
         * Decodes a ChatHistoryResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatHistoryResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.ChatHistoryResp;

        /**
         * Verifies a ChatHistoryResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatHistoryResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatHistoryResp
         */
        public static fromObject(object: { [k: string]: any }): proto.ChatHistoryResp;

        /**
         * Creates a plain object from a ChatHistoryResp message. Also converts values to other types if specified.
         * @param message ChatHistoryResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.ChatHistoryResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatHistoryResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatHistoryResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ChatMessagePush. */
    interface IChatMessagePush {

        /** ChatMessagePush message */
        message?: (proto.IChatMessage|null);
    }

    /** Represents a ChatMessagePush. */
    class ChatMessagePush implements IChatMessagePush {

        /**
         * Constructs a new ChatMessagePush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IChatMessagePush);

        /** ChatMessagePush message. */
        public message?: (proto.IChatMessage|null);

        /**
         * Creates a new ChatMessagePush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatMessagePush instance
         */
        public static create(properties?: proto.IChatMessagePush): proto.ChatMessagePush;

        /**
         * Encodes the specified ChatMessagePush message. Does not implicitly {@link proto.ChatMessagePush.verify|verify} messages.
         * @param message ChatMessagePush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IChatMessagePush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatMessagePush message, length delimited. Does not implicitly {@link proto.ChatMessagePush.verify|verify} messages.
         * @param message ChatMessagePush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IChatMessagePush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatMessagePush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatMessagePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.ChatMessagePush;

        /**
         * Decodes a ChatMessagePush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatMessagePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.ChatMessagePush;

        /**
         * Verifies a ChatMessagePush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatMessagePush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatMessagePush
         */
        public static fromObject(object: { [k: string]: any }): proto.ChatMessagePush;

        /**
         * Creates a plain object from a ChatMessagePush message. Also converts values to other types if specified.
         * @param message ChatMessagePush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.ChatMessagePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatMessagePush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatMessagePush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a WorldChatHistoryPush. */
    interface IWorldChatHistoryPush {

        /** WorldChatHistoryPush history */
        history?: (proto.IChatHistoryResp|null);
    }

    /** Represents a WorldChatHistoryPush. */
    class WorldChatHistoryPush implements IWorldChatHistoryPush {

        /**
         * Constructs a new WorldChatHistoryPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IWorldChatHistoryPush);

        /** WorldChatHistoryPush history. */
        public history?: (proto.IChatHistoryResp|null);

        /**
         * Creates a new WorldChatHistoryPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns WorldChatHistoryPush instance
         */
        public static create(properties?: proto.IWorldChatHistoryPush): proto.WorldChatHistoryPush;

        /**
         * Encodes the specified WorldChatHistoryPush message. Does not implicitly {@link proto.WorldChatHistoryPush.verify|verify} messages.
         * @param message WorldChatHistoryPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IWorldChatHistoryPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified WorldChatHistoryPush message, length delimited. Does not implicitly {@link proto.WorldChatHistoryPush.verify|verify} messages.
         * @param message WorldChatHistoryPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IWorldChatHistoryPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WorldChatHistoryPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns WorldChatHistoryPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.WorldChatHistoryPush;

        /**
         * Decodes a WorldChatHistoryPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns WorldChatHistoryPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.WorldChatHistoryPush;

        /**
         * Verifies a WorldChatHistoryPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a WorldChatHistoryPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns WorldChatHistoryPush
         */
        public static fromObject(object: { [k: string]: any }): proto.WorldChatHistoryPush;

        /**
         * Creates a plain object from a WorldChatHistoryPush message. Also converts values to other types if specified.
         * @param message WorldChatHistoryPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.WorldChatHistoryPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this WorldChatHistoryPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for WorldChatHistoryPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** ChatChannel enum. */
    enum ChatChannel {
        ChatUnknown = 0,
        ChatWorld = 1,
        ChatRoom = 2
    }

    /** Properties of a ChatMessage. */
    interface IChatMessage {

        /** ChatMessage msgUid */
        msgUid?: (number|Long|null);

        /** ChatMessage channel */
        channel?: (proto.ChatChannel|null);

        /** ChatMessage senderId */
        senderId?: (number|Long|null);

        /** ChatMessage senderName */
        senderName?: (string|null);

        /** ChatMessage targetId */
        targetId?: (number|Long|null);

        /** ChatMessage content */
        content?: (string|null);

        /** ChatMessage timestamp */
        timestamp?: (number|Long|null);

        /** ChatMessage sectorId */
        sectorId?: (number|null);
    }

    /** Represents a ChatMessage. */
    class ChatMessage implements IChatMessage {

        /**
         * Constructs a new ChatMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IChatMessage);

        /** ChatMessage msgUid. */
        public msgUid: (number|Long);

        /** ChatMessage channel. */
        public channel: proto.ChatChannel;

        /** ChatMessage senderId. */
        public senderId: (number|Long);

        /** ChatMessage senderName. */
        public senderName: string;

        /** ChatMessage targetId. */
        public targetId: (number|Long);

        /** ChatMessage content. */
        public content: string;

        /** ChatMessage timestamp. */
        public timestamp: (number|Long);

        /** ChatMessage sectorId. */
        public sectorId: number;

        /**
         * Creates a new ChatMessage instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChatMessage instance
         */
        public static create(properties?: proto.IChatMessage): proto.ChatMessage;

        /**
         * Encodes the specified ChatMessage message. Does not implicitly {@link proto.ChatMessage.verify|verify} messages.
         * @param message ChatMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IChatMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChatMessage message, length delimited. Does not implicitly {@link proto.ChatMessage.verify|verify} messages.
         * @param message ChatMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IChatMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.ChatMessage;

        /**
         * Decodes a ChatMessage message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.ChatMessage;

        /**
         * Verifies a ChatMessage message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChatMessage message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChatMessage
         */
        public static fromObject(object: { [k: string]: any }): proto.ChatMessage;

        /**
         * Creates a plain object from a ChatMessage message. Also converts values to other types if specified.
         * @param message ChatMessage
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.ChatMessage, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChatMessage to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChatMessage
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** ErrorCode enum. */
    enum ErrorCode {
        ErrOk = 0,
        ErrSystem = 1,
        ErrInvalidParam = 2,
        ErrNotLoggedIn = 3,
        ErrServiceUnavailable = 4,
        LoginNameInvalid = 101,
        LoginAlreadyLogin = 102,
        LoginSectorNotFound = 103,
        TicTacToeAlreadyMatching = 201,
        TicTacToeAlreadyInRoom = 202,
        TicTacToeNotMatching = 203,
        TicTacToeNotInRoom = 204,
        TicTacToeRoomFinished = 205,
        TicTacToeNotYourTurn = 206,
        TicTacToeCellOccupied = 207,
        TicTacToeInvalidCell = 208,
        TicTacToeDrawAlreadyPending = 209,
        TicTacToeDrawNotPending = 210,
        TicTacToeDrawSelfRespond = 211,
        ChatContentEmpty = 301,
        ChatContentTooLong = 302,
        ChatChannelInvalid = 303,
        ChatNotInRoom = 304
    }

    /** Properties of a ClientMsg. */
    interface IClientMsg {

        /** ClientMsg msgId */
        msgId?: (proto.MsgId|null);

        /** ClientMsg body */
        body?: (Uint8Array|null);
    }

    /** Represents a ClientMsg. */
    class ClientMsg implements IClientMsg {

        /**
         * Constructs a new ClientMsg.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IClientMsg);

        /** ClientMsg msgId. */
        public msgId: proto.MsgId;

        /** ClientMsg body. */
        public body: Uint8Array;

        /**
         * Creates a new ClientMsg instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ClientMsg instance
         */
        public static create(properties?: proto.IClientMsg): proto.ClientMsg;

        /**
         * Encodes the specified ClientMsg message. Does not implicitly {@link proto.ClientMsg.verify|verify} messages.
         * @param message ClientMsg message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IClientMsg, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ClientMsg message, length delimited. Does not implicitly {@link proto.ClientMsg.verify|verify} messages.
         * @param message ClientMsg message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IClientMsg, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClientMsg message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ClientMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.ClientMsg;

        /**
         * Decodes a ClientMsg message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ClientMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.ClientMsg;

        /**
         * Verifies a ClientMsg message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ClientMsg message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ClientMsg
         */
        public static fromObject(object: { [k: string]: any }): proto.ClientMsg;

        /**
         * Creates a plain object from a ClientMsg message. Also converts values to other types if specified.
         * @param message ClientMsg
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.ClientMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ClientMsg to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ClientMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** LoginType enum. */
    enum LoginType {
        LoginUnknown = 0,
        LoginDebug = 1
    }

    /** Properties of a HeadProfile. */
    interface IHeadProfile {

        /** HeadProfile avatarId */
        avatarId?: (number|null);

        /** HeadProfile frameId */
        frameId?: (number|null);
    }

    /** Represents a HeadProfile. */
    class HeadProfile implements IHeadProfile {

        /**
         * Constructs a new HeadProfile.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IHeadProfile);

        /** HeadProfile avatarId. */
        public avatarId: number;

        /** HeadProfile frameId. */
        public frameId: number;

        /**
         * Creates a new HeadProfile instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HeadProfile instance
         */
        public static create(properties?: proto.IHeadProfile): proto.HeadProfile;

        /**
         * Encodes the specified HeadProfile message. Does not implicitly {@link proto.HeadProfile.verify|verify} messages.
         * @param message HeadProfile message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IHeadProfile, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HeadProfile message, length delimited. Does not implicitly {@link proto.HeadProfile.verify|verify} messages.
         * @param message HeadProfile message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IHeadProfile, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HeadProfile message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HeadProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.HeadProfile;

        /**
         * Decodes a HeadProfile message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HeadProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.HeadProfile;

        /**
         * Verifies a HeadProfile message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HeadProfile message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HeadProfile
         */
        public static fromObject(object: { [k: string]: any }): proto.HeadProfile;

        /**
         * Creates a plain object from a HeadProfile message. Also converts values to other types if specified.
         * @param message HeadProfile
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.HeadProfile, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HeadProfile to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HeadProfile
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeStatsBrief. */
    interface ITicTacToeStatsBrief {

        /** TicTacToeStatsBrief wins */
        wins?: (number|null);

        /** TicTacToeStatsBrief losses */
        losses?: (number|null);

        /** TicTacToeStatsBrief draws */
        draws?: (number|null);
    }

    /** Represents a TicTacToeStatsBrief. */
    class TicTacToeStatsBrief implements ITicTacToeStatsBrief {

        /**
         * Constructs a new TicTacToeStatsBrief.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeStatsBrief);

        /** TicTacToeStatsBrief wins. */
        public wins: number;

        /** TicTacToeStatsBrief losses. */
        public losses: number;

        /** TicTacToeStatsBrief draws. */
        public draws: number;

        /**
         * Creates a new TicTacToeStatsBrief instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeStatsBrief instance
         */
        public static create(properties?: proto.ITicTacToeStatsBrief): proto.TicTacToeStatsBrief;

        /**
         * Encodes the specified TicTacToeStatsBrief message. Does not implicitly {@link proto.TicTacToeStatsBrief.verify|verify} messages.
         * @param message TicTacToeStatsBrief message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeStatsBrief, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeStatsBrief message, length delimited. Does not implicitly {@link proto.TicTacToeStatsBrief.verify|verify} messages.
         * @param message TicTacToeStatsBrief message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeStatsBrief, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeStatsBrief message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeStatsBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeStatsBrief;

        /**
         * Decodes a TicTacToeStatsBrief message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeStatsBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeStatsBrief;

        /**
         * Verifies a TicTacToeStatsBrief message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeStatsBrief message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeStatsBrief
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeStatsBrief;

        /**
         * Creates a plain object from a TicTacToeStatsBrief message. Also converts values to other types if specified.
         * @param message TicTacToeStatsBrief
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeStatsBrief, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeStatsBrief to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeStatsBrief
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlayerBrief. */
    interface IPlayerBrief {

        /** PlayerBrief playerId */
        playerId?: (number|Long|null);

        /** PlayerBrief nickname */
        nickname?: (string|null);

        /** PlayerBrief online */
        online?: (boolean|null);

        /** PlayerBrief head */
        head?: (proto.IHeadProfile|null);

        /** PlayerBrief sectorId */
        sectorId?: (number|null);

        /** PlayerBrief ticTacToeStats */
        ticTacToeStats?: (proto.ITicTacToeStatsBrief|null);
    }

    /** Represents a PlayerBrief. */
    class PlayerBrief implements IPlayerBrief {

        /**
         * Constructs a new PlayerBrief.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IPlayerBrief);

        /** PlayerBrief playerId. */
        public playerId: (number|Long);

        /** PlayerBrief nickname. */
        public nickname: string;

        /** PlayerBrief online. */
        public online: boolean;

        /** PlayerBrief head. */
        public head?: (proto.IHeadProfile|null);

        /** PlayerBrief sectorId. */
        public sectorId: number;

        /** PlayerBrief ticTacToeStats. */
        public ticTacToeStats?: (proto.ITicTacToeStatsBrief|null);

        /**
         * Creates a new PlayerBrief instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerBrief instance
         */
        public static create(properties?: proto.IPlayerBrief): proto.PlayerBrief;

        /**
         * Encodes the specified PlayerBrief message. Does not implicitly {@link proto.PlayerBrief.verify|verify} messages.
         * @param message PlayerBrief message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IPlayerBrief, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerBrief message, length delimited. Does not implicitly {@link proto.PlayerBrief.verify|verify} messages.
         * @param message PlayerBrief message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IPlayerBrief, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerBrief message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.PlayerBrief;

        /**
         * Decodes a PlayerBrief message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.PlayerBrief;

        /**
         * Verifies a PlayerBrief message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerBrief message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerBrief
         */
        public static fromObject(object: { [k: string]: any }): proto.PlayerBrief;

        /**
         * Creates a plain object from a PlayerBrief message. Also converts values to other types if specified.
         * @param message PlayerBrief
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.PlayerBrief, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerBrief to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerBrief
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** GameType enum. */
    enum GameType {
        GameUnknown = 0,
        GameTicTacToe = 1
    }

    /** Properties of a SectorInfo. */
    interface ISectorInfo {

        /** SectorInfo sectorId */
        sectorId?: (number|null);

        /** SectorInfo sectorName */
        sectorName?: (string|null);

        /** SectorInfo status */
        status?: (number|null);

        /** SectorInfo hasRole */
        hasRole?: (boolean|null);

        /** SectorInfo roleNickname */
        roleNickname?: (string|null);
    }

    /** Represents a SectorInfo. */
    class SectorInfo implements ISectorInfo {

        /**
         * Constructs a new SectorInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ISectorInfo);

        /** SectorInfo sectorId. */
        public sectorId: number;

        /** SectorInfo sectorName. */
        public sectorName: string;

        /** SectorInfo status. */
        public status: number;

        /** SectorInfo hasRole. */
        public hasRole: boolean;

        /** SectorInfo roleNickname. */
        public roleNickname: string;

        /**
         * Creates a new SectorInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SectorInfo instance
         */
        public static create(properties?: proto.ISectorInfo): proto.SectorInfo;

        /**
         * Encodes the specified SectorInfo message. Does not implicitly {@link proto.SectorInfo.verify|verify} messages.
         * @param message SectorInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ISectorInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SectorInfo message, length delimited. Does not implicitly {@link proto.SectorInfo.verify|verify} messages.
         * @param message SectorInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ISectorInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SectorInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SectorInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.SectorInfo;

        /**
         * Decodes a SectorInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SectorInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.SectorInfo;

        /**
         * Verifies a SectorInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SectorInfo message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SectorInfo
         */
        public static fromObject(object: { [k: string]: any }): proto.SectorInfo;

        /**
         * Creates a plain object from a SectorInfo message. Also converts values to other types if specified.
         * @param message SectorInfo
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.SectorInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SectorInfo to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SectorInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** MsgId enum. */
    enum MsgId {
        MsgUnknown = 0,
        MsgHeartBeatReq = 101,
        MsgHeartBeatResp = 102,
        MsgAccountLoginReq = 103,
        MsgAccountLoginResp = 104,
        MsgSectorListReq = 105,
        MsgSectorListResp = 106,
        MsgPlayerLoginReq = 107,
        MsgPlayerLoginResp = 108,
        MsgAccountFailPush = 150,
        MsgAccountLogoutPush = 152,
        MsgPlayerLoginFinishPush = 154,
        MsgPlayerInfoPush = 156,
        MsgGameTimeSyncPush = 158,
        MsgPlayerDayChangedPush = 160,
        MsgTicTacToeMatchStartReq = 201,
        MsgTicTacToeMatchStartResp = 202,
        MsgTicTacToeMatchCancelReq = 203,
        MsgTicTacToeMatchCancelResp = 204,
        MsgTicTacToeMoveReq = 205,
        MsgTicTacToeMoveResp = 206,
        MsgTicTacToeResignReq = 207,
        MsgTicTacToeResignResp = 208,
        MsgTicTacToeDrawOfferReq = 209,
        MsgTicTacToeDrawOfferResp = 210,
        MsgTicTacToeDrawRespondReq = 211,
        MsgTicTacToeDrawRespondResp = 212,
        MsgTicTacToeRecordListReq = 213,
        MsgTicTacToeRecordListResp = 214,
        MsgTicTacToeMatchSuccessPush = 250,
        MsgTicTacToeRoomSnapshotPush = 252,
        MsgTicTacToeMovePush = 254,
        MsgTicTacToeDrawOfferPush = 256,
        MsgTicTacToeDrawResultPush = 258,
        MsgTicTacToePlayerStatusPush = 260,
        MsgTicTacToeGameOverPush = 262,
        MsgChatSendReq = 301,
        MsgChatSendResp = 302,
        MsgChatHistoryReq = 303,
        MsgChatHistoryResp = 304,
        MsgChatMessagePush = 350,
        MsgWorldChatHistoryPush = 352
    }

    /** Properties of a HeartBeatReq. */
    interface IHeartBeatReq {

        /** HeartBeatReq clientTime */
        clientTime?: (number|Long|null);
    }

    /** Represents a HeartBeatReq. */
    class HeartBeatReq implements IHeartBeatReq {

        /**
         * Constructs a new HeartBeatReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IHeartBeatReq);

        /** HeartBeatReq clientTime. */
        public clientTime: (number|Long);

        /**
         * Creates a new HeartBeatReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HeartBeatReq instance
         */
        public static create(properties?: proto.IHeartBeatReq): proto.HeartBeatReq;

        /**
         * Encodes the specified HeartBeatReq message. Does not implicitly {@link proto.HeartBeatReq.verify|verify} messages.
         * @param message HeartBeatReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IHeartBeatReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HeartBeatReq message, length delimited. Does not implicitly {@link proto.HeartBeatReq.verify|verify} messages.
         * @param message HeartBeatReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IHeartBeatReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HeartBeatReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HeartBeatReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.HeartBeatReq;

        /**
         * Decodes a HeartBeatReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HeartBeatReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.HeartBeatReq;

        /**
         * Verifies a HeartBeatReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HeartBeatReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HeartBeatReq
         */
        public static fromObject(object: { [k: string]: any }): proto.HeartBeatReq;

        /**
         * Creates a plain object from a HeartBeatReq message. Also converts values to other types if specified.
         * @param message HeartBeatReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.HeartBeatReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HeartBeatReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HeartBeatReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HeartBeatResp. */
    interface IHeartBeatResp {

        /** HeartBeatResp serverTime */
        serverTime?: (number|Long|null);
    }

    /** Represents a HeartBeatResp. */
    class HeartBeatResp implements IHeartBeatResp {

        /**
         * Constructs a new HeartBeatResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IHeartBeatResp);

        /** HeartBeatResp serverTime. */
        public serverTime: (number|Long);

        /**
         * Creates a new HeartBeatResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HeartBeatResp instance
         */
        public static create(properties?: proto.IHeartBeatResp): proto.HeartBeatResp;

        /**
         * Encodes the specified HeartBeatResp message. Does not implicitly {@link proto.HeartBeatResp.verify|verify} messages.
         * @param message HeartBeatResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IHeartBeatResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HeartBeatResp message, length delimited. Does not implicitly {@link proto.HeartBeatResp.verify|verify} messages.
         * @param message HeartBeatResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IHeartBeatResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HeartBeatResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HeartBeatResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.HeartBeatResp;

        /**
         * Decodes a HeartBeatResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HeartBeatResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.HeartBeatResp;

        /**
         * Verifies a HeartBeatResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HeartBeatResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HeartBeatResp
         */
        public static fromObject(object: { [k: string]: any }): proto.HeartBeatResp;

        /**
         * Creates a plain object from a HeartBeatResp message. Also converts values to other types if specified.
         * @param message HeartBeatResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.HeartBeatResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HeartBeatResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HeartBeatResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AccountLoginReq. */
    interface IAccountLoginReq {

        /** AccountLoginReq loginType */
        loginType?: (proto.LoginType|null);

        /** AccountLoginReq loginName */
        loginName?: (string|null);

        /** AccountLoginReq token */
        token?: (string|null);
    }

    /** Represents an AccountLoginReq. */
    class AccountLoginReq implements IAccountLoginReq {

        /**
         * Constructs a new AccountLoginReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IAccountLoginReq);

        /** AccountLoginReq loginType. */
        public loginType: proto.LoginType;

        /** AccountLoginReq loginName. */
        public loginName: string;

        /** AccountLoginReq token. */
        public token: string;

        /**
         * Creates a new AccountLoginReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns AccountLoginReq instance
         */
        public static create(properties?: proto.IAccountLoginReq): proto.AccountLoginReq;

        /**
         * Encodes the specified AccountLoginReq message. Does not implicitly {@link proto.AccountLoginReq.verify|verify} messages.
         * @param message AccountLoginReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IAccountLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified AccountLoginReq message, length delimited. Does not implicitly {@link proto.AccountLoginReq.verify|verify} messages.
         * @param message AccountLoginReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IAccountLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AccountLoginReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AccountLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.AccountLoginReq;

        /**
         * Decodes an AccountLoginReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns AccountLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.AccountLoginReq;

        /**
         * Verifies an AccountLoginReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an AccountLoginReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns AccountLoginReq
         */
        public static fromObject(object: { [k: string]: any }): proto.AccountLoginReq;

        /**
         * Creates a plain object from an AccountLoginReq message. Also converts values to other types if specified.
         * @param message AccountLoginReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.AccountLoginReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this AccountLoginReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for AccountLoginReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AccountLoginResp. */
    interface IAccountLoginResp {

        /** AccountLoginResp code */
        code?: (proto.ErrorCode|null);

        /** AccountLoginResp accountId */
        accountId?: (string|null);

        /** AccountLoginResp defaultSector */
        defaultSector?: (proto.ISectorInfo|null);
    }

    /** Represents an AccountLoginResp. */
    class AccountLoginResp implements IAccountLoginResp {

        /**
         * Constructs a new AccountLoginResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IAccountLoginResp);

        /** AccountLoginResp code. */
        public code: proto.ErrorCode;

        /** AccountLoginResp accountId. */
        public accountId: string;

        /** AccountLoginResp defaultSector. */
        public defaultSector?: (proto.ISectorInfo|null);

        /**
         * Creates a new AccountLoginResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns AccountLoginResp instance
         */
        public static create(properties?: proto.IAccountLoginResp): proto.AccountLoginResp;

        /**
         * Encodes the specified AccountLoginResp message. Does not implicitly {@link proto.AccountLoginResp.verify|verify} messages.
         * @param message AccountLoginResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IAccountLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified AccountLoginResp message, length delimited. Does not implicitly {@link proto.AccountLoginResp.verify|verify} messages.
         * @param message AccountLoginResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IAccountLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AccountLoginResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AccountLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.AccountLoginResp;

        /**
         * Decodes an AccountLoginResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns AccountLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.AccountLoginResp;

        /**
         * Verifies an AccountLoginResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an AccountLoginResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns AccountLoginResp
         */
        public static fromObject(object: { [k: string]: any }): proto.AccountLoginResp;

        /**
         * Creates a plain object from an AccountLoginResp message. Also converts values to other types if specified.
         * @param message AccountLoginResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.AccountLoginResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this AccountLoginResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for AccountLoginResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SectorListReq. */
    interface ISectorListReq {
    }

    /** Represents a SectorListReq. */
    class SectorListReq implements ISectorListReq {

        /**
         * Constructs a new SectorListReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ISectorListReq);

        /**
         * Creates a new SectorListReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SectorListReq instance
         */
        public static create(properties?: proto.ISectorListReq): proto.SectorListReq;

        /**
         * Encodes the specified SectorListReq message. Does not implicitly {@link proto.SectorListReq.verify|verify} messages.
         * @param message SectorListReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ISectorListReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SectorListReq message, length delimited. Does not implicitly {@link proto.SectorListReq.verify|verify} messages.
         * @param message SectorListReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ISectorListReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SectorListReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SectorListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.SectorListReq;

        /**
         * Decodes a SectorListReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SectorListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.SectorListReq;

        /**
         * Verifies a SectorListReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SectorListReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SectorListReq
         */
        public static fromObject(object: { [k: string]: any }): proto.SectorListReq;

        /**
         * Creates a plain object from a SectorListReq message. Also converts values to other types if specified.
         * @param message SectorListReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.SectorListReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SectorListReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SectorListReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SectorListResp. */
    interface ISectorListResp {

        /** SectorListResp code */
        code?: (proto.ErrorCode|null);

        /** SectorListResp sectors */
        sectors?: (proto.ISectorInfo[]|null);
    }

    /** Represents a SectorListResp. */
    class SectorListResp implements ISectorListResp {

        /**
         * Constructs a new SectorListResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ISectorListResp);

        /** SectorListResp code. */
        public code: proto.ErrorCode;

        /** SectorListResp sectors. */
        public sectors: proto.ISectorInfo[];

        /**
         * Creates a new SectorListResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SectorListResp instance
         */
        public static create(properties?: proto.ISectorListResp): proto.SectorListResp;

        /**
         * Encodes the specified SectorListResp message. Does not implicitly {@link proto.SectorListResp.verify|verify} messages.
         * @param message SectorListResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ISectorListResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SectorListResp message, length delimited. Does not implicitly {@link proto.SectorListResp.verify|verify} messages.
         * @param message SectorListResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ISectorListResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SectorListResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SectorListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.SectorListResp;

        /**
         * Decodes a SectorListResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SectorListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.SectorListResp;

        /**
         * Verifies a SectorListResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SectorListResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SectorListResp
         */
        public static fromObject(object: { [k: string]: any }): proto.SectorListResp;

        /**
         * Creates a plain object from a SectorListResp message. Also converts values to other types if specified.
         * @param message SectorListResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.SectorListResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SectorListResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SectorListResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlayerLoginReq. */
    interface IPlayerLoginReq {

        /** PlayerLoginReq sectorId */
        sectorId?: (number|null);
    }

    /** Represents a PlayerLoginReq. */
    class PlayerLoginReq implements IPlayerLoginReq {

        /**
         * Constructs a new PlayerLoginReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IPlayerLoginReq);

        /** PlayerLoginReq sectorId. */
        public sectorId: number;

        /**
         * Creates a new PlayerLoginReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerLoginReq instance
         */
        public static create(properties?: proto.IPlayerLoginReq): proto.PlayerLoginReq;

        /**
         * Encodes the specified PlayerLoginReq message. Does not implicitly {@link proto.PlayerLoginReq.verify|verify} messages.
         * @param message PlayerLoginReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IPlayerLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerLoginReq message, length delimited. Does not implicitly {@link proto.PlayerLoginReq.verify|verify} messages.
         * @param message PlayerLoginReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IPlayerLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerLoginReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.PlayerLoginReq;

        /**
         * Decodes a PlayerLoginReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerLoginReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.PlayerLoginReq;

        /**
         * Verifies a PlayerLoginReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerLoginReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerLoginReq
         */
        public static fromObject(object: { [k: string]: any }): proto.PlayerLoginReq;

        /**
         * Creates a plain object from a PlayerLoginReq message. Also converts values to other types if specified.
         * @param message PlayerLoginReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.PlayerLoginReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerLoginReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerLoginReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlayerLoginResp. */
    interface IPlayerLoginResp {

        /** PlayerLoginResp code */
        code?: (proto.ErrorCode|null);

        /** PlayerLoginResp player */
        player?: (proto.IPlayerBrief|null);

        /** PlayerLoginResp sectorId */
        sectorId?: (number|null);

        /** PlayerLoginResp serverTime */
        serverTime?: (number|Long|null);
    }

    /** Represents a PlayerLoginResp. */
    class PlayerLoginResp implements IPlayerLoginResp {

        /**
         * Constructs a new PlayerLoginResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IPlayerLoginResp);

        /** PlayerLoginResp code. */
        public code: proto.ErrorCode;

        /** PlayerLoginResp player. */
        public player?: (proto.IPlayerBrief|null);

        /** PlayerLoginResp sectorId. */
        public sectorId: number;

        /** PlayerLoginResp serverTime. */
        public serverTime: (number|Long);

        /**
         * Creates a new PlayerLoginResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerLoginResp instance
         */
        public static create(properties?: proto.IPlayerLoginResp): proto.PlayerLoginResp;

        /**
         * Encodes the specified PlayerLoginResp message. Does not implicitly {@link proto.PlayerLoginResp.verify|verify} messages.
         * @param message PlayerLoginResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IPlayerLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerLoginResp message, length delimited. Does not implicitly {@link proto.PlayerLoginResp.verify|verify} messages.
         * @param message PlayerLoginResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IPlayerLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerLoginResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.PlayerLoginResp;

        /**
         * Decodes a PlayerLoginResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerLoginResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.PlayerLoginResp;

        /**
         * Verifies a PlayerLoginResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerLoginResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerLoginResp
         */
        public static fromObject(object: { [k: string]: any }): proto.PlayerLoginResp;

        /**
         * Creates a plain object from a PlayerLoginResp message. Also converts values to other types if specified.
         * @param message PlayerLoginResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.PlayerLoginResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerLoginResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerLoginResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a GameTimeSyncPush. */
    interface IGameTimeSyncPush {

        /** GameTimeSyncPush serverTime */
        serverTime?: (number|Long|null);
    }

    /** Represents a GameTimeSyncPush. */
    class GameTimeSyncPush implements IGameTimeSyncPush {

        /**
         * Constructs a new GameTimeSyncPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IGameTimeSyncPush);

        /** GameTimeSyncPush serverTime. */
        public serverTime: (number|Long);

        /**
         * Creates a new GameTimeSyncPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GameTimeSyncPush instance
         */
        public static create(properties?: proto.IGameTimeSyncPush): proto.GameTimeSyncPush;

        /**
         * Encodes the specified GameTimeSyncPush message. Does not implicitly {@link proto.GameTimeSyncPush.verify|verify} messages.
         * @param message GameTimeSyncPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IGameTimeSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified GameTimeSyncPush message, length delimited. Does not implicitly {@link proto.GameTimeSyncPush.verify|verify} messages.
         * @param message GameTimeSyncPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IGameTimeSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameTimeSyncPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GameTimeSyncPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.GameTimeSyncPush;

        /**
         * Decodes a GameTimeSyncPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GameTimeSyncPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.GameTimeSyncPush;

        /**
         * Verifies a GameTimeSyncPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a GameTimeSyncPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns GameTimeSyncPush
         */
        public static fromObject(object: { [k: string]: any }): proto.GameTimeSyncPush;

        /**
         * Creates a plain object from a GameTimeSyncPush message. Also converts values to other types if specified.
         * @param message GameTimeSyncPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.GameTimeSyncPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this GameTimeSyncPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for GameTimeSyncPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AccountFailPush. */
    interface IAccountFailPush {

        /** AccountFailPush code */
        code?: (proto.ErrorCode|null);

        /** AccountFailPush message */
        message?: (string|null);
    }

    /** Represents an AccountFailPush. */
    class AccountFailPush implements IAccountFailPush {

        /**
         * Constructs a new AccountFailPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IAccountFailPush);

        /** AccountFailPush code. */
        public code: proto.ErrorCode;

        /** AccountFailPush message. */
        public message: string;

        /**
         * Creates a new AccountFailPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns AccountFailPush instance
         */
        public static create(properties?: proto.IAccountFailPush): proto.AccountFailPush;

        /**
         * Encodes the specified AccountFailPush message. Does not implicitly {@link proto.AccountFailPush.verify|verify} messages.
         * @param message AccountFailPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IAccountFailPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified AccountFailPush message, length delimited. Does not implicitly {@link proto.AccountFailPush.verify|verify} messages.
         * @param message AccountFailPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IAccountFailPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AccountFailPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AccountFailPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.AccountFailPush;

        /**
         * Decodes an AccountFailPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns AccountFailPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.AccountFailPush;

        /**
         * Verifies an AccountFailPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an AccountFailPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns AccountFailPush
         */
        public static fromObject(object: { [k: string]: any }): proto.AccountFailPush;

        /**
         * Creates a plain object from an AccountFailPush message. Also converts values to other types if specified.
         * @param message AccountFailPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.AccountFailPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this AccountFailPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for AccountFailPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AccountLogoutPush. */
    interface IAccountLogoutPush {

        /** AccountLogoutPush reason */
        reason?: (proto.LogoutReason|null);

        /** AccountLogoutPush message */
        message?: (string|null);
    }

    /** Represents an AccountLogoutPush. */
    class AccountLogoutPush implements IAccountLogoutPush {

        /**
         * Constructs a new AccountLogoutPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IAccountLogoutPush);

        /** AccountLogoutPush reason. */
        public reason: proto.LogoutReason;

        /** AccountLogoutPush message. */
        public message: string;

        /**
         * Creates a new AccountLogoutPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns AccountLogoutPush instance
         */
        public static create(properties?: proto.IAccountLogoutPush): proto.AccountLogoutPush;

        /**
         * Encodes the specified AccountLogoutPush message. Does not implicitly {@link proto.AccountLogoutPush.verify|verify} messages.
         * @param message AccountLogoutPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IAccountLogoutPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified AccountLogoutPush message, length delimited. Does not implicitly {@link proto.AccountLogoutPush.verify|verify} messages.
         * @param message AccountLogoutPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IAccountLogoutPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AccountLogoutPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AccountLogoutPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.AccountLogoutPush;

        /**
         * Decodes an AccountLogoutPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns AccountLogoutPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.AccountLogoutPush;

        /**
         * Verifies an AccountLogoutPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an AccountLogoutPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns AccountLogoutPush
         */
        public static fromObject(object: { [k: string]: any }): proto.AccountLogoutPush;

        /**
         * Creates a plain object from an AccountLogoutPush message. Also converts values to other types if specified.
         * @param message AccountLogoutPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.AccountLogoutPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this AccountLogoutPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for AccountLogoutPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlayerLoginFinishPush. */
    interface IPlayerLoginFinishPush {

        /** PlayerLoginFinishPush playerId */
        playerId?: (number|Long|null);

        /** PlayerLoginFinishPush inRoom */
        inRoom?: (boolean|null);

        /** PlayerLoginFinishPush roomId */
        roomId?: (number|Long|null);

        /** PlayerLoginFinishPush gameType */
        gameType?: (proto.GameType|null);
    }

    /** Represents a PlayerLoginFinishPush. */
    class PlayerLoginFinishPush implements IPlayerLoginFinishPush {

        /**
         * Constructs a new PlayerLoginFinishPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IPlayerLoginFinishPush);

        /** PlayerLoginFinishPush playerId. */
        public playerId: (number|Long);

        /** PlayerLoginFinishPush inRoom. */
        public inRoom: boolean;

        /** PlayerLoginFinishPush roomId. */
        public roomId: (number|Long);

        /** PlayerLoginFinishPush gameType. */
        public gameType: proto.GameType;

        /**
         * Creates a new PlayerLoginFinishPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerLoginFinishPush instance
         */
        public static create(properties?: proto.IPlayerLoginFinishPush): proto.PlayerLoginFinishPush;

        /**
         * Encodes the specified PlayerLoginFinishPush message. Does not implicitly {@link proto.PlayerLoginFinishPush.verify|verify} messages.
         * @param message PlayerLoginFinishPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IPlayerLoginFinishPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerLoginFinishPush message, length delimited. Does not implicitly {@link proto.PlayerLoginFinishPush.verify|verify} messages.
         * @param message PlayerLoginFinishPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IPlayerLoginFinishPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerLoginFinishPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerLoginFinishPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.PlayerLoginFinishPush;

        /**
         * Decodes a PlayerLoginFinishPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerLoginFinishPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.PlayerLoginFinishPush;

        /**
         * Verifies a PlayerLoginFinishPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerLoginFinishPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerLoginFinishPush
         */
        public static fromObject(object: { [k: string]: any }): proto.PlayerLoginFinishPush;

        /**
         * Creates a plain object from a PlayerLoginFinishPush message. Also converts values to other types if specified.
         * @param message PlayerLoginFinishPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.PlayerLoginFinishPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerLoginFinishPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerLoginFinishPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlayerDayChangedPush. */
    interface IPlayerDayChangedPush {

        /** PlayerDayChangedPush serverTime */
        serverTime?: (number|Long|null);

        /** PlayerDayChangedPush player */
        player?: (proto.IPlayerBrief|null);
    }

    /** Represents a PlayerDayChangedPush. */
    class PlayerDayChangedPush implements IPlayerDayChangedPush {

        /**
         * Constructs a new PlayerDayChangedPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IPlayerDayChangedPush);

        /** PlayerDayChangedPush serverTime. */
        public serverTime: (number|Long);

        /** PlayerDayChangedPush player. */
        public player?: (proto.IPlayerBrief|null);

        /**
         * Creates a new PlayerDayChangedPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerDayChangedPush instance
         */
        public static create(properties?: proto.IPlayerDayChangedPush): proto.PlayerDayChangedPush;

        /**
         * Encodes the specified PlayerDayChangedPush message. Does not implicitly {@link proto.PlayerDayChangedPush.verify|verify} messages.
         * @param message PlayerDayChangedPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IPlayerDayChangedPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerDayChangedPush message, length delimited. Does not implicitly {@link proto.PlayerDayChangedPush.verify|verify} messages.
         * @param message PlayerDayChangedPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IPlayerDayChangedPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerDayChangedPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerDayChangedPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.PlayerDayChangedPush;

        /**
         * Decodes a PlayerDayChangedPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerDayChangedPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.PlayerDayChangedPush;

        /**
         * Verifies a PlayerDayChangedPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerDayChangedPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerDayChangedPush
         */
        public static fromObject(object: { [k: string]: any }): proto.PlayerDayChangedPush;

        /**
         * Creates a plain object from a PlayerDayChangedPush message. Also converts values to other types if specified.
         * @param message PlayerDayChangedPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.PlayerDayChangedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerDayChangedPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerDayChangedPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlayerInfoPush. */
    interface IPlayerInfoPush {

        /** PlayerInfoPush player */
        player?: (proto.IPlayerBrief|null);
    }

    /** Represents a PlayerInfoPush. */
    class PlayerInfoPush implements IPlayerInfoPush {

        /**
         * Constructs a new PlayerInfoPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.IPlayerInfoPush);

        /** PlayerInfoPush player. */
        public player?: (proto.IPlayerBrief|null);

        /**
         * Creates a new PlayerInfoPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerInfoPush instance
         */
        public static create(properties?: proto.IPlayerInfoPush): proto.PlayerInfoPush;

        /**
         * Encodes the specified PlayerInfoPush message. Does not implicitly {@link proto.PlayerInfoPush.verify|verify} messages.
         * @param message PlayerInfoPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.IPlayerInfoPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerInfoPush message, length delimited. Does not implicitly {@link proto.PlayerInfoPush.verify|verify} messages.
         * @param message PlayerInfoPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.IPlayerInfoPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerInfoPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerInfoPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.PlayerInfoPush;

        /**
         * Decodes a PlayerInfoPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerInfoPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.PlayerInfoPush;

        /**
         * Verifies a PlayerInfoPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerInfoPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerInfoPush
         */
        public static fromObject(object: { [k: string]: any }): proto.PlayerInfoPush;

        /**
         * Creates a plain object from a PlayerInfoPush message. Also converts values to other types if specified.
         * @param message PlayerInfoPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.PlayerInfoPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerInfoPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerInfoPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** LogoutReason enum. */
    enum LogoutReason {
        LogoutNormal = 0,
        LogoutOtherLogin = 1,
        LogoutServerShutdown = 2,
        LogoutTimeout = 3
    }

    /** Properties of a TicTacToeMatchStartReq. */
    interface ITicTacToeMatchStartReq {
    }

    /** Represents a TicTacToeMatchStartReq. */
    class TicTacToeMatchStartReq implements ITicTacToeMatchStartReq {

        /**
         * Constructs a new TicTacToeMatchStartReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMatchStartReq);

        /**
         * Creates a new TicTacToeMatchStartReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMatchStartReq instance
         */
        public static create(properties?: proto.ITicTacToeMatchStartReq): proto.TicTacToeMatchStartReq;

        /**
         * Encodes the specified TicTacToeMatchStartReq message. Does not implicitly {@link proto.TicTacToeMatchStartReq.verify|verify} messages.
         * @param message TicTacToeMatchStartReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMatchStartReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMatchStartReq message, length delimited. Does not implicitly {@link proto.TicTacToeMatchStartReq.verify|verify} messages.
         * @param message TicTacToeMatchStartReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMatchStartReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMatchStartReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMatchStartReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMatchStartReq;

        /**
         * Decodes a TicTacToeMatchStartReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMatchStartReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMatchStartReq;

        /**
         * Verifies a TicTacToeMatchStartReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMatchStartReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMatchStartReq
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMatchStartReq;

        /**
         * Creates a plain object from a TicTacToeMatchStartReq message. Also converts values to other types if specified.
         * @param message TicTacToeMatchStartReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMatchStartReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMatchStartReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMatchStartReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeMatchStartResp. */
    interface ITicTacToeMatchStartResp {

        /** TicTacToeMatchStartResp code */
        code?: (proto.ErrorCode|null);
    }

    /** Represents a TicTacToeMatchStartResp. */
    class TicTacToeMatchStartResp implements ITicTacToeMatchStartResp {

        /**
         * Constructs a new TicTacToeMatchStartResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMatchStartResp);

        /** TicTacToeMatchStartResp code. */
        public code: proto.ErrorCode;

        /**
         * Creates a new TicTacToeMatchStartResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMatchStartResp instance
         */
        public static create(properties?: proto.ITicTacToeMatchStartResp): proto.TicTacToeMatchStartResp;

        /**
         * Encodes the specified TicTacToeMatchStartResp message. Does not implicitly {@link proto.TicTacToeMatchStartResp.verify|verify} messages.
         * @param message TicTacToeMatchStartResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMatchStartResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMatchStartResp message, length delimited. Does not implicitly {@link proto.TicTacToeMatchStartResp.verify|verify} messages.
         * @param message TicTacToeMatchStartResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMatchStartResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMatchStartResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMatchStartResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMatchStartResp;

        /**
         * Decodes a TicTacToeMatchStartResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMatchStartResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMatchStartResp;

        /**
         * Verifies a TicTacToeMatchStartResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMatchStartResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMatchStartResp
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMatchStartResp;

        /**
         * Creates a plain object from a TicTacToeMatchStartResp message. Also converts values to other types if specified.
         * @param message TicTacToeMatchStartResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMatchStartResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMatchStartResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMatchStartResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeMatchCancelReq. */
    interface ITicTacToeMatchCancelReq {
    }

    /** Represents a TicTacToeMatchCancelReq. */
    class TicTacToeMatchCancelReq implements ITicTacToeMatchCancelReq {

        /**
         * Constructs a new TicTacToeMatchCancelReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMatchCancelReq);

        /**
         * Creates a new TicTacToeMatchCancelReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMatchCancelReq instance
         */
        public static create(properties?: proto.ITicTacToeMatchCancelReq): proto.TicTacToeMatchCancelReq;

        /**
         * Encodes the specified TicTacToeMatchCancelReq message. Does not implicitly {@link proto.TicTacToeMatchCancelReq.verify|verify} messages.
         * @param message TicTacToeMatchCancelReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMatchCancelReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMatchCancelReq message, length delimited. Does not implicitly {@link proto.TicTacToeMatchCancelReq.verify|verify} messages.
         * @param message TicTacToeMatchCancelReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMatchCancelReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMatchCancelReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMatchCancelReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMatchCancelReq;

        /**
         * Decodes a TicTacToeMatchCancelReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMatchCancelReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMatchCancelReq;

        /**
         * Verifies a TicTacToeMatchCancelReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMatchCancelReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMatchCancelReq
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMatchCancelReq;

        /**
         * Creates a plain object from a TicTacToeMatchCancelReq message. Also converts values to other types if specified.
         * @param message TicTacToeMatchCancelReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMatchCancelReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMatchCancelReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMatchCancelReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeMatchCancelResp. */
    interface ITicTacToeMatchCancelResp {

        /** TicTacToeMatchCancelResp code */
        code?: (proto.ErrorCode|null);
    }

    /** Represents a TicTacToeMatchCancelResp. */
    class TicTacToeMatchCancelResp implements ITicTacToeMatchCancelResp {

        /**
         * Constructs a new TicTacToeMatchCancelResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMatchCancelResp);

        /** TicTacToeMatchCancelResp code. */
        public code: proto.ErrorCode;

        /**
         * Creates a new TicTacToeMatchCancelResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMatchCancelResp instance
         */
        public static create(properties?: proto.ITicTacToeMatchCancelResp): proto.TicTacToeMatchCancelResp;

        /**
         * Encodes the specified TicTacToeMatchCancelResp message. Does not implicitly {@link proto.TicTacToeMatchCancelResp.verify|verify} messages.
         * @param message TicTacToeMatchCancelResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMatchCancelResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMatchCancelResp message, length delimited. Does not implicitly {@link proto.TicTacToeMatchCancelResp.verify|verify} messages.
         * @param message TicTacToeMatchCancelResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMatchCancelResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMatchCancelResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMatchCancelResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMatchCancelResp;

        /**
         * Decodes a TicTacToeMatchCancelResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMatchCancelResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMatchCancelResp;

        /**
         * Verifies a TicTacToeMatchCancelResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMatchCancelResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMatchCancelResp
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMatchCancelResp;

        /**
         * Creates a plain object from a TicTacToeMatchCancelResp message. Also converts values to other types if specified.
         * @param message TicTacToeMatchCancelResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMatchCancelResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMatchCancelResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMatchCancelResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeMoveReq. */
    interface ITicTacToeMoveReq {

        /** TicTacToeMoveReq index */
        index?: (number|null);
    }

    /** Represents a TicTacToeMoveReq. */
    class TicTacToeMoveReq implements ITicTacToeMoveReq {

        /**
         * Constructs a new TicTacToeMoveReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMoveReq);

        /** TicTacToeMoveReq index. */
        public index: number;

        /**
         * Creates a new TicTacToeMoveReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMoveReq instance
         */
        public static create(properties?: proto.ITicTacToeMoveReq): proto.TicTacToeMoveReq;

        /**
         * Encodes the specified TicTacToeMoveReq message. Does not implicitly {@link proto.TicTacToeMoveReq.verify|verify} messages.
         * @param message TicTacToeMoveReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMoveReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMoveReq message, length delimited. Does not implicitly {@link proto.TicTacToeMoveReq.verify|verify} messages.
         * @param message TicTacToeMoveReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMoveReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMoveReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMoveReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMoveReq;

        /**
         * Decodes a TicTacToeMoveReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMoveReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMoveReq;

        /**
         * Verifies a TicTacToeMoveReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMoveReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMoveReq
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMoveReq;

        /**
         * Creates a plain object from a TicTacToeMoveReq message. Also converts values to other types if specified.
         * @param message TicTacToeMoveReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMoveReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMoveReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMoveReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeMoveResp. */
    interface ITicTacToeMoveResp {

        /** TicTacToeMoveResp code */
        code?: (proto.ErrorCode|null);
    }

    /** Represents a TicTacToeMoveResp. */
    class TicTacToeMoveResp implements ITicTacToeMoveResp {

        /**
         * Constructs a new TicTacToeMoveResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMoveResp);

        /** TicTacToeMoveResp code. */
        public code: proto.ErrorCode;

        /**
         * Creates a new TicTacToeMoveResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMoveResp instance
         */
        public static create(properties?: proto.ITicTacToeMoveResp): proto.TicTacToeMoveResp;

        /**
         * Encodes the specified TicTacToeMoveResp message. Does not implicitly {@link proto.TicTacToeMoveResp.verify|verify} messages.
         * @param message TicTacToeMoveResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMoveResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMoveResp message, length delimited. Does not implicitly {@link proto.TicTacToeMoveResp.verify|verify} messages.
         * @param message TicTacToeMoveResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMoveResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMoveResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMoveResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMoveResp;

        /**
         * Decodes a TicTacToeMoveResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMoveResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMoveResp;

        /**
         * Verifies a TicTacToeMoveResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMoveResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMoveResp
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMoveResp;

        /**
         * Creates a plain object from a TicTacToeMoveResp message. Also converts values to other types if specified.
         * @param message TicTacToeMoveResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMoveResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMoveResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMoveResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeResignReq. */
    interface ITicTacToeResignReq {
    }

    /** Represents a TicTacToeResignReq. */
    class TicTacToeResignReq implements ITicTacToeResignReq {

        /**
         * Constructs a new TicTacToeResignReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeResignReq);

        /**
         * Creates a new TicTacToeResignReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeResignReq instance
         */
        public static create(properties?: proto.ITicTacToeResignReq): proto.TicTacToeResignReq;

        /**
         * Encodes the specified TicTacToeResignReq message. Does not implicitly {@link proto.TicTacToeResignReq.verify|verify} messages.
         * @param message TicTacToeResignReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeResignReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeResignReq message, length delimited. Does not implicitly {@link proto.TicTacToeResignReq.verify|verify} messages.
         * @param message TicTacToeResignReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeResignReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeResignReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeResignReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeResignReq;

        /**
         * Decodes a TicTacToeResignReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeResignReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeResignReq;

        /**
         * Verifies a TicTacToeResignReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeResignReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeResignReq
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeResignReq;

        /**
         * Creates a plain object from a TicTacToeResignReq message. Also converts values to other types if specified.
         * @param message TicTacToeResignReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeResignReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeResignReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeResignReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeResignResp. */
    interface ITicTacToeResignResp {

        /** TicTacToeResignResp code */
        code?: (proto.ErrorCode|null);
    }

    /** Represents a TicTacToeResignResp. */
    class TicTacToeResignResp implements ITicTacToeResignResp {

        /**
         * Constructs a new TicTacToeResignResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeResignResp);

        /** TicTacToeResignResp code. */
        public code: proto.ErrorCode;

        /**
         * Creates a new TicTacToeResignResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeResignResp instance
         */
        public static create(properties?: proto.ITicTacToeResignResp): proto.TicTacToeResignResp;

        /**
         * Encodes the specified TicTacToeResignResp message. Does not implicitly {@link proto.TicTacToeResignResp.verify|verify} messages.
         * @param message TicTacToeResignResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeResignResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeResignResp message, length delimited. Does not implicitly {@link proto.TicTacToeResignResp.verify|verify} messages.
         * @param message TicTacToeResignResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeResignResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeResignResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeResignResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeResignResp;

        /**
         * Decodes a TicTacToeResignResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeResignResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeResignResp;

        /**
         * Verifies a TicTacToeResignResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeResignResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeResignResp
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeResignResp;

        /**
         * Creates a plain object from a TicTacToeResignResp message. Also converts values to other types if specified.
         * @param message TicTacToeResignResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeResignResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeResignResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeResignResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeDrawOfferReq. */
    interface ITicTacToeDrawOfferReq {
    }

    /** Represents a TicTacToeDrawOfferReq. */
    class TicTacToeDrawOfferReq implements ITicTacToeDrawOfferReq {

        /**
         * Constructs a new TicTacToeDrawOfferReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeDrawOfferReq);

        /**
         * Creates a new TicTacToeDrawOfferReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeDrawOfferReq instance
         */
        public static create(properties?: proto.ITicTacToeDrawOfferReq): proto.TicTacToeDrawOfferReq;

        /**
         * Encodes the specified TicTacToeDrawOfferReq message. Does not implicitly {@link proto.TicTacToeDrawOfferReq.verify|verify} messages.
         * @param message TicTacToeDrawOfferReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeDrawOfferReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeDrawOfferReq message, length delimited. Does not implicitly {@link proto.TicTacToeDrawOfferReq.verify|verify} messages.
         * @param message TicTacToeDrawOfferReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeDrawOfferReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeDrawOfferReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeDrawOfferReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeDrawOfferReq;

        /**
         * Decodes a TicTacToeDrawOfferReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeDrawOfferReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeDrawOfferReq;

        /**
         * Verifies a TicTacToeDrawOfferReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeDrawOfferReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeDrawOfferReq
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeDrawOfferReq;

        /**
         * Creates a plain object from a TicTacToeDrawOfferReq message. Also converts values to other types if specified.
         * @param message TicTacToeDrawOfferReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeDrawOfferReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeDrawOfferReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeDrawOfferReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeDrawOfferResp. */
    interface ITicTacToeDrawOfferResp {

        /** TicTacToeDrawOfferResp code */
        code?: (proto.ErrorCode|null);
    }

    /** Represents a TicTacToeDrawOfferResp. */
    class TicTacToeDrawOfferResp implements ITicTacToeDrawOfferResp {

        /**
         * Constructs a new TicTacToeDrawOfferResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeDrawOfferResp);

        /** TicTacToeDrawOfferResp code. */
        public code: proto.ErrorCode;

        /**
         * Creates a new TicTacToeDrawOfferResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeDrawOfferResp instance
         */
        public static create(properties?: proto.ITicTacToeDrawOfferResp): proto.TicTacToeDrawOfferResp;

        /**
         * Encodes the specified TicTacToeDrawOfferResp message. Does not implicitly {@link proto.TicTacToeDrawOfferResp.verify|verify} messages.
         * @param message TicTacToeDrawOfferResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeDrawOfferResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeDrawOfferResp message, length delimited. Does not implicitly {@link proto.TicTacToeDrawOfferResp.verify|verify} messages.
         * @param message TicTacToeDrawOfferResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeDrawOfferResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeDrawOfferResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeDrawOfferResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeDrawOfferResp;

        /**
         * Decodes a TicTacToeDrawOfferResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeDrawOfferResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeDrawOfferResp;

        /**
         * Verifies a TicTacToeDrawOfferResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeDrawOfferResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeDrawOfferResp
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeDrawOfferResp;

        /**
         * Creates a plain object from a TicTacToeDrawOfferResp message. Also converts values to other types if specified.
         * @param message TicTacToeDrawOfferResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeDrawOfferResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeDrawOfferResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeDrawOfferResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeDrawRespondReq. */
    interface ITicTacToeDrawRespondReq {

        /** TicTacToeDrawRespondReq accept */
        accept?: (boolean|null);
    }

    /** Represents a TicTacToeDrawRespondReq. */
    class TicTacToeDrawRespondReq implements ITicTacToeDrawRespondReq {

        /**
         * Constructs a new TicTacToeDrawRespondReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeDrawRespondReq);

        /** TicTacToeDrawRespondReq accept. */
        public accept: boolean;

        /**
         * Creates a new TicTacToeDrawRespondReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeDrawRespondReq instance
         */
        public static create(properties?: proto.ITicTacToeDrawRespondReq): proto.TicTacToeDrawRespondReq;

        /**
         * Encodes the specified TicTacToeDrawRespondReq message. Does not implicitly {@link proto.TicTacToeDrawRespondReq.verify|verify} messages.
         * @param message TicTacToeDrawRespondReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeDrawRespondReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeDrawRespondReq message, length delimited. Does not implicitly {@link proto.TicTacToeDrawRespondReq.verify|verify} messages.
         * @param message TicTacToeDrawRespondReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeDrawRespondReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeDrawRespondReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeDrawRespondReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeDrawRespondReq;

        /**
         * Decodes a TicTacToeDrawRespondReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeDrawRespondReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeDrawRespondReq;

        /**
         * Verifies a TicTacToeDrawRespondReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeDrawRespondReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeDrawRespondReq
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeDrawRespondReq;

        /**
         * Creates a plain object from a TicTacToeDrawRespondReq message. Also converts values to other types if specified.
         * @param message TicTacToeDrawRespondReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeDrawRespondReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeDrawRespondReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeDrawRespondReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeDrawRespondResp. */
    interface ITicTacToeDrawRespondResp {

        /** TicTacToeDrawRespondResp code */
        code?: (proto.ErrorCode|null);
    }

    /** Represents a TicTacToeDrawRespondResp. */
    class TicTacToeDrawRespondResp implements ITicTacToeDrawRespondResp {

        /**
         * Constructs a new TicTacToeDrawRespondResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeDrawRespondResp);

        /** TicTacToeDrawRespondResp code. */
        public code: proto.ErrorCode;

        /**
         * Creates a new TicTacToeDrawRespondResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeDrawRespondResp instance
         */
        public static create(properties?: proto.ITicTacToeDrawRespondResp): proto.TicTacToeDrawRespondResp;

        /**
         * Encodes the specified TicTacToeDrawRespondResp message. Does not implicitly {@link proto.TicTacToeDrawRespondResp.verify|verify} messages.
         * @param message TicTacToeDrawRespondResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeDrawRespondResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeDrawRespondResp message, length delimited. Does not implicitly {@link proto.TicTacToeDrawRespondResp.verify|verify} messages.
         * @param message TicTacToeDrawRespondResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeDrawRespondResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeDrawRespondResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeDrawRespondResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeDrawRespondResp;

        /**
         * Decodes a TicTacToeDrawRespondResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeDrawRespondResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeDrawRespondResp;

        /**
         * Verifies a TicTacToeDrawRespondResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeDrawRespondResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeDrawRespondResp
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeDrawRespondResp;

        /**
         * Creates a plain object from a TicTacToeDrawRespondResp message. Also converts values to other types if specified.
         * @param message TicTacToeDrawRespondResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeDrawRespondResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeDrawRespondResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeDrawRespondResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeRecordListReq. */
    interface ITicTacToeRecordListReq {
    }

    /** Represents a TicTacToeRecordListReq. */
    class TicTacToeRecordListReq implements ITicTacToeRecordListReq {

        /**
         * Constructs a new TicTacToeRecordListReq.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeRecordListReq);

        /**
         * Creates a new TicTacToeRecordListReq instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeRecordListReq instance
         */
        public static create(properties?: proto.ITicTacToeRecordListReq): proto.TicTacToeRecordListReq;

        /**
         * Encodes the specified TicTacToeRecordListReq message. Does not implicitly {@link proto.TicTacToeRecordListReq.verify|verify} messages.
         * @param message TicTacToeRecordListReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeRecordListReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeRecordListReq message, length delimited. Does not implicitly {@link proto.TicTacToeRecordListReq.verify|verify} messages.
         * @param message TicTacToeRecordListReq message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeRecordListReq, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeRecordListReq message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeRecordListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeRecordListReq;

        /**
         * Decodes a TicTacToeRecordListReq message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeRecordListReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeRecordListReq;

        /**
         * Verifies a TicTacToeRecordListReq message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeRecordListReq message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeRecordListReq
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeRecordListReq;

        /**
         * Creates a plain object from a TicTacToeRecordListReq message. Also converts values to other types if specified.
         * @param message TicTacToeRecordListReq
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeRecordListReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeRecordListReq to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeRecordListReq
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeRecordListResp. */
    interface ITicTacToeRecordListResp {

        /** TicTacToeRecordListResp code */
        code?: (proto.ErrorCode|null);

        /** TicTacToeRecordListResp records */
        records?: (proto.ITicTacToeRecordBrief[]|null);
    }

    /** Represents a TicTacToeRecordListResp. */
    class TicTacToeRecordListResp implements ITicTacToeRecordListResp {

        /**
         * Constructs a new TicTacToeRecordListResp.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeRecordListResp);

        /** TicTacToeRecordListResp code. */
        public code: proto.ErrorCode;

        /** TicTacToeRecordListResp records. */
        public records: proto.ITicTacToeRecordBrief[];

        /**
         * Creates a new TicTacToeRecordListResp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeRecordListResp instance
         */
        public static create(properties?: proto.ITicTacToeRecordListResp): proto.TicTacToeRecordListResp;

        /**
         * Encodes the specified TicTacToeRecordListResp message. Does not implicitly {@link proto.TicTacToeRecordListResp.verify|verify} messages.
         * @param message TicTacToeRecordListResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeRecordListResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeRecordListResp message, length delimited. Does not implicitly {@link proto.TicTacToeRecordListResp.verify|verify} messages.
         * @param message TicTacToeRecordListResp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeRecordListResp, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeRecordListResp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeRecordListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeRecordListResp;

        /**
         * Decodes a TicTacToeRecordListResp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeRecordListResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeRecordListResp;

        /**
         * Verifies a TicTacToeRecordListResp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeRecordListResp message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeRecordListResp
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeRecordListResp;

        /**
         * Creates a plain object from a TicTacToeRecordListResp message. Also converts values to other types if specified.
         * @param message TicTacToeRecordListResp
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeRecordListResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeRecordListResp to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeRecordListResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeMatchSuccessPush. */
    interface ITicTacToeMatchSuccessPush {

        /** TicTacToeMatchSuccessPush roomId */
        roomId?: (number|Long|null);

        /** TicTacToeMatchSuccessPush opponentId */
        opponentId?: (number|Long|null);

        /** TicTacToeMatchSuccessPush opponentName */
        opponentName?: (string|null);

        /** TicTacToeMatchSuccessPush myPiece */
        myPiece?: (proto.TicTacToePiece|null);
    }

    /** Represents a TicTacToeMatchSuccessPush. */
    class TicTacToeMatchSuccessPush implements ITicTacToeMatchSuccessPush {

        /**
         * Constructs a new TicTacToeMatchSuccessPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMatchSuccessPush);

        /** TicTacToeMatchSuccessPush roomId. */
        public roomId: (number|Long);

        /** TicTacToeMatchSuccessPush opponentId. */
        public opponentId: (number|Long);

        /** TicTacToeMatchSuccessPush opponentName. */
        public opponentName: string;

        /** TicTacToeMatchSuccessPush myPiece. */
        public myPiece: proto.TicTacToePiece;

        /**
         * Creates a new TicTacToeMatchSuccessPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMatchSuccessPush instance
         */
        public static create(properties?: proto.ITicTacToeMatchSuccessPush): proto.TicTacToeMatchSuccessPush;

        /**
         * Encodes the specified TicTacToeMatchSuccessPush message. Does not implicitly {@link proto.TicTacToeMatchSuccessPush.verify|verify} messages.
         * @param message TicTacToeMatchSuccessPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMatchSuccessPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMatchSuccessPush message, length delimited. Does not implicitly {@link proto.TicTacToeMatchSuccessPush.verify|verify} messages.
         * @param message TicTacToeMatchSuccessPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMatchSuccessPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMatchSuccessPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMatchSuccessPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMatchSuccessPush;

        /**
         * Decodes a TicTacToeMatchSuccessPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMatchSuccessPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMatchSuccessPush;

        /**
         * Verifies a TicTacToeMatchSuccessPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMatchSuccessPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMatchSuccessPush
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMatchSuccessPush;

        /**
         * Creates a plain object from a TicTacToeMatchSuccessPush message. Also converts values to other types if specified.
         * @param message TicTacToeMatchSuccessPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMatchSuccessPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMatchSuccessPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMatchSuccessPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeRoomSnapshotPush. */
    interface ITicTacToeRoomSnapshotPush {

        /** TicTacToeRoomSnapshotPush roomId */
        roomId?: (number|Long|null);

        /** TicTacToeRoomSnapshotPush xPlayer */
        xPlayer?: (proto.ITicTacToePlayerInfo|null);

        /** TicTacToeRoomSnapshotPush oPlayer */
        oPlayer?: (proto.ITicTacToePlayerInfo|null);

        /** TicTacToeRoomSnapshotPush board */
        board?: (number[]|null);

        /** TicTacToeRoomSnapshotPush currentTurn */
        currentTurn?: (proto.TicTacToePiece|null);

        /** TicTacToeRoomSnapshotPush moveCount */
        moveCount?: (number|null);

        /** TicTacToeRoomSnapshotPush lastMoveIndex */
        lastMoveIndex?: (number|null);

        /** TicTacToeRoomSnapshotPush drawOfferPlayerId */
        drawOfferPlayerId?: (number|Long|null);

        /** TicTacToeRoomSnapshotPush roomMessages */
        roomMessages?: (proto.IChatMessage[]|null);

        /** TicTacToeRoomSnapshotPush startedAtMillis */
        startedAtMillis?: (number|Long|null);
    }

    /** Represents a TicTacToeRoomSnapshotPush. */
    class TicTacToeRoomSnapshotPush implements ITicTacToeRoomSnapshotPush {

        /**
         * Constructs a new TicTacToeRoomSnapshotPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeRoomSnapshotPush);

        /** TicTacToeRoomSnapshotPush roomId. */
        public roomId: (number|Long);

        /** TicTacToeRoomSnapshotPush xPlayer. */
        public xPlayer?: (proto.ITicTacToePlayerInfo|null);

        /** TicTacToeRoomSnapshotPush oPlayer. */
        public oPlayer?: (proto.ITicTacToePlayerInfo|null);

        /** TicTacToeRoomSnapshotPush board. */
        public board: number[];

        /** TicTacToeRoomSnapshotPush currentTurn. */
        public currentTurn: proto.TicTacToePiece;

        /** TicTacToeRoomSnapshotPush moveCount. */
        public moveCount: number;

        /** TicTacToeRoomSnapshotPush lastMoveIndex. */
        public lastMoveIndex: number;

        /** TicTacToeRoomSnapshotPush drawOfferPlayerId. */
        public drawOfferPlayerId: (number|Long);

        /** TicTacToeRoomSnapshotPush roomMessages. */
        public roomMessages: proto.IChatMessage[];

        /** TicTacToeRoomSnapshotPush startedAtMillis. */
        public startedAtMillis: (number|Long);

        /**
         * Creates a new TicTacToeRoomSnapshotPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeRoomSnapshotPush instance
         */
        public static create(properties?: proto.ITicTacToeRoomSnapshotPush): proto.TicTacToeRoomSnapshotPush;

        /**
         * Encodes the specified TicTacToeRoomSnapshotPush message. Does not implicitly {@link proto.TicTacToeRoomSnapshotPush.verify|verify} messages.
         * @param message TicTacToeRoomSnapshotPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeRoomSnapshotPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeRoomSnapshotPush message, length delimited. Does not implicitly {@link proto.TicTacToeRoomSnapshotPush.verify|verify} messages.
         * @param message TicTacToeRoomSnapshotPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeRoomSnapshotPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeRoomSnapshotPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeRoomSnapshotPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeRoomSnapshotPush;

        /**
         * Decodes a TicTacToeRoomSnapshotPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeRoomSnapshotPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeRoomSnapshotPush;

        /**
         * Verifies a TicTacToeRoomSnapshotPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeRoomSnapshotPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeRoomSnapshotPush
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeRoomSnapshotPush;

        /**
         * Creates a plain object from a TicTacToeRoomSnapshotPush message. Also converts values to other types if specified.
         * @param message TicTacToeRoomSnapshotPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeRoomSnapshotPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeRoomSnapshotPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeRoomSnapshotPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeMovePush. */
    interface ITicTacToeMovePush {

        /** TicTacToeMovePush roomId */
        roomId?: (number|Long|null);

        /** TicTacToeMovePush playerId */
        playerId?: (number|Long|null);

        /** TicTacToeMovePush piece */
        piece?: (proto.TicTacToePiece|null);

        /** TicTacToeMovePush index */
        index?: (number|null);

        /** TicTacToeMovePush moveCount */
        moveCount?: (number|null);

        /** TicTacToeMovePush nextTurn */
        nextTurn?: (proto.TicTacToePiece|null);
    }

    /** Represents a TicTacToeMovePush. */
    class TicTacToeMovePush implements ITicTacToeMovePush {

        /**
         * Constructs a new TicTacToeMovePush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeMovePush);

        /** TicTacToeMovePush roomId. */
        public roomId: (number|Long);

        /** TicTacToeMovePush playerId. */
        public playerId: (number|Long);

        /** TicTacToeMovePush piece. */
        public piece: proto.TicTacToePiece;

        /** TicTacToeMovePush index. */
        public index: number;

        /** TicTacToeMovePush moveCount. */
        public moveCount: number;

        /** TicTacToeMovePush nextTurn. */
        public nextTurn: proto.TicTacToePiece;

        /**
         * Creates a new TicTacToeMovePush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeMovePush instance
         */
        public static create(properties?: proto.ITicTacToeMovePush): proto.TicTacToeMovePush;

        /**
         * Encodes the specified TicTacToeMovePush message. Does not implicitly {@link proto.TicTacToeMovePush.verify|verify} messages.
         * @param message TicTacToeMovePush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeMovePush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeMovePush message, length delimited. Does not implicitly {@link proto.TicTacToeMovePush.verify|verify} messages.
         * @param message TicTacToeMovePush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeMovePush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeMovePush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeMovePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeMovePush;

        /**
         * Decodes a TicTacToeMovePush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeMovePush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeMovePush;

        /**
         * Verifies a TicTacToeMovePush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeMovePush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeMovePush
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeMovePush;

        /**
         * Creates a plain object from a TicTacToeMovePush message. Also converts values to other types if specified.
         * @param message TicTacToeMovePush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeMovePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeMovePush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeMovePush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeDrawOfferPush. */
    interface ITicTacToeDrawOfferPush {

        /** TicTacToeDrawOfferPush roomId */
        roomId?: (number|Long|null);

        /** TicTacToeDrawOfferPush fromPlayerId */
        fromPlayerId?: (number|Long|null);

        /** TicTacToeDrawOfferPush fromNickname */
        fromNickname?: (string|null);
    }

    /** Represents a TicTacToeDrawOfferPush. */
    class TicTacToeDrawOfferPush implements ITicTacToeDrawOfferPush {

        /**
         * Constructs a new TicTacToeDrawOfferPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeDrawOfferPush);

        /** TicTacToeDrawOfferPush roomId. */
        public roomId: (number|Long);

        /** TicTacToeDrawOfferPush fromPlayerId. */
        public fromPlayerId: (number|Long);

        /** TicTacToeDrawOfferPush fromNickname. */
        public fromNickname: string;

        /**
         * Creates a new TicTacToeDrawOfferPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeDrawOfferPush instance
         */
        public static create(properties?: proto.ITicTacToeDrawOfferPush): proto.TicTacToeDrawOfferPush;

        /**
         * Encodes the specified TicTacToeDrawOfferPush message. Does not implicitly {@link proto.TicTacToeDrawOfferPush.verify|verify} messages.
         * @param message TicTacToeDrawOfferPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeDrawOfferPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeDrawOfferPush message, length delimited. Does not implicitly {@link proto.TicTacToeDrawOfferPush.verify|verify} messages.
         * @param message TicTacToeDrawOfferPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeDrawOfferPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeDrawOfferPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeDrawOfferPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeDrawOfferPush;

        /**
         * Decodes a TicTacToeDrawOfferPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeDrawOfferPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeDrawOfferPush;

        /**
         * Verifies a TicTacToeDrawOfferPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeDrawOfferPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeDrawOfferPush
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeDrawOfferPush;

        /**
         * Creates a plain object from a TicTacToeDrawOfferPush message. Also converts values to other types if specified.
         * @param message TicTacToeDrawOfferPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeDrawOfferPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeDrawOfferPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeDrawOfferPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeDrawResultPush. */
    interface ITicTacToeDrawResultPush {

        /** TicTacToeDrawResultPush roomId */
        roomId?: (number|Long|null);

        /** TicTacToeDrawResultPush accepted */
        accepted?: (boolean|null);

        /** TicTacToeDrawResultPush byPlayerId */
        byPlayerId?: (number|Long|null);
    }

    /** Represents a TicTacToeDrawResultPush. */
    class TicTacToeDrawResultPush implements ITicTacToeDrawResultPush {

        /**
         * Constructs a new TicTacToeDrawResultPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeDrawResultPush);

        /** TicTacToeDrawResultPush roomId. */
        public roomId: (number|Long);

        /** TicTacToeDrawResultPush accepted. */
        public accepted: boolean;

        /** TicTacToeDrawResultPush byPlayerId. */
        public byPlayerId: (number|Long);

        /**
         * Creates a new TicTacToeDrawResultPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeDrawResultPush instance
         */
        public static create(properties?: proto.ITicTacToeDrawResultPush): proto.TicTacToeDrawResultPush;

        /**
         * Encodes the specified TicTacToeDrawResultPush message. Does not implicitly {@link proto.TicTacToeDrawResultPush.verify|verify} messages.
         * @param message TicTacToeDrawResultPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeDrawResultPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeDrawResultPush message, length delimited. Does not implicitly {@link proto.TicTacToeDrawResultPush.verify|verify} messages.
         * @param message TicTacToeDrawResultPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeDrawResultPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeDrawResultPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeDrawResultPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeDrawResultPush;

        /**
         * Decodes a TicTacToeDrawResultPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeDrawResultPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeDrawResultPush;

        /**
         * Verifies a TicTacToeDrawResultPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeDrawResultPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeDrawResultPush
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeDrawResultPush;

        /**
         * Creates a plain object from a TicTacToeDrawResultPush message. Also converts values to other types if specified.
         * @param message TicTacToeDrawResultPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeDrawResultPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeDrawResultPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeDrawResultPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToePlayerStatusPush. */
    interface ITicTacToePlayerStatusPush {

        /** TicTacToePlayerStatusPush roomId */
        roomId?: (number|Long|null);

        /** TicTacToePlayerStatusPush playerId */
        playerId?: (number|Long|null);

        /** TicTacToePlayerStatusPush online */
        online?: (boolean|null);
    }

    /** Represents a TicTacToePlayerStatusPush. */
    class TicTacToePlayerStatusPush implements ITicTacToePlayerStatusPush {

        /**
         * Constructs a new TicTacToePlayerStatusPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToePlayerStatusPush);

        /** TicTacToePlayerStatusPush roomId. */
        public roomId: (number|Long);

        /** TicTacToePlayerStatusPush playerId. */
        public playerId: (number|Long);

        /** TicTacToePlayerStatusPush online. */
        public online: boolean;

        /**
         * Creates a new TicTacToePlayerStatusPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToePlayerStatusPush instance
         */
        public static create(properties?: proto.ITicTacToePlayerStatusPush): proto.TicTacToePlayerStatusPush;

        /**
         * Encodes the specified TicTacToePlayerStatusPush message. Does not implicitly {@link proto.TicTacToePlayerStatusPush.verify|verify} messages.
         * @param message TicTacToePlayerStatusPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToePlayerStatusPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToePlayerStatusPush message, length delimited. Does not implicitly {@link proto.TicTacToePlayerStatusPush.verify|verify} messages.
         * @param message TicTacToePlayerStatusPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToePlayerStatusPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToePlayerStatusPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToePlayerStatusPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToePlayerStatusPush;

        /**
         * Decodes a TicTacToePlayerStatusPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToePlayerStatusPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToePlayerStatusPush;

        /**
         * Verifies a TicTacToePlayerStatusPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToePlayerStatusPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToePlayerStatusPush
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToePlayerStatusPush;

        /**
         * Creates a plain object from a TicTacToePlayerStatusPush message. Also converts values to other types if specified.
         * @param message TicTacToePlayerStatusPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToePlayerStatusPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToePlayerStatusPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToePlayerStatusPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeGameOverPush. */
    interface ITicTacToeGameOverPush {

        /** TicTacToeGameOverPush roomId */
        roomId?: (number|Long|null);

        /** TicTacToeGameOverPush winnerPiece */
        winnerPiece?: (proto.TicTacToePiece|null);

        /** TicTacToeGameOverPush winnerPlayerId */
        winnerPlayerId?: (number|Long|null);

        /** TicTacToeGameOverPush reason */
        reason?: (proto.TicTacToeGameOverReason|null);

        /** TicTacToeGameOverPush winningLine */
        winningLine?: (number[]|null);

        /** TicTacToeGameOverPush totalMoves */
        totalMoves?: (number|null);

        /** TicTacToeGameOverPush endedAtMillis */
        endedAtMillis?: (number|Long|null);
    }

    /** Represents a TicTacToeGameOverPush. */
    class TicTacToeGameOverPush implements ITicTacToeGameOverPush {

        /**
         * Constructs a new TicTacToeGameOverPush.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeGameOverPush);

        /** TicTacToeGameOverPush roomId. */
        public roomId: (number|Long);

        /** TicTacToeGameOverPush winnerPiece. */
        public winnerPiece: proto.TicTacToePiece;

        /** TicTacToeGameOverPush winnerPlayerId. */
        public winnerPlayerId: (number|Long);

        /** TicTacToeGameOverPush reason. */
        public reason: proto.TicTacToeGameOverReason;

        /** TicTacToeGameOverPush winningLine. */
        public winningLine: number[];

        /** TicTacToeGameOverPush totalMoves. */
        public totalMoves: number;

        /** TicTacToeGameOverPush endedAtMillis. */
        public endedAtMillis: (number|Long);

        /**
         * Creates a new TicTacToeGameOverPush instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeGameOverPush instance
         */
        public static create(properties?: proto.ITicTacToeGameOverPush): proto.TicTacToeGameOverPush;

        /**
         * Encodes the specified TicTacToeGameOverPush message. Does not implicitly {@link proto.TicTacToeGameOverPush.verify|verify} messages.
         * @param message TicTacToeGameOverPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeGameOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeGameOverPush message, length delimited. Does not implicitly {@link proto.TicTacToeGameOverPush.verify|verify} messages.
         * @param message TicTacToeGameOverPush message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeGameOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeGameOverPush message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeGameOverPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeGameOverPush;

        /**
         * Decodes a TicTacToeGameOverPush message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeGameOverPush
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeGameOverPush;

        /**
         * Verifies a TicTacToeGameOverPush message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeGameOverPush message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeGameOverPush
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeGameOverPush;

        /**
         * Creates a plain object from a TicTacToeGameOverPush message. Also converts values to other types if specified.
         * @param message TicTacToeGameOverPush
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeGameOverPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeGameOverPush to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeGameOverPush
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** TicTacToePiece enum. */
    enum TicTacToePiece {
        PieceNone = 0,
        PieceX = 1,
        PieceO = 2
    }

    /** TicTacToeGameOverReason enum. */
    enum TicTacToeGameOverReason {
        ReasonUnknown = 0,
        ReasonThreeInRow = 1,
        ReasonBoardFull = 2,
        ReasonResign = 3,
        ReasonDrawAgreed = 4
    }

    /** Properties of a TicTacToePlayerInfo. */
    interface ITicTacToePlayerInfo {

        /** TicTacToePlayerInfo playerId */
        playerId?: (number|Long|null);

        /** TicTacToePlayerInfo nickname */
        nickname?: (string|null);

        /** TicTacToePlayerInfo piece */
        piece?: (proto.TicTacToePiece|null);

        /** TicTacToePlayerInfo online */
        online?: (boolean|null);
    }

    /** Represents a TicTacToePlayerInfo. */
    class TicTacToePlayerInfo implements ITicTacToePlayerInfo {

        /**
         * Constructs a new TicTacToePlayerInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToePlayerInfo);

        /** TicTacToePlayerInfo playerId. */
        public playerId: (number|Long);

        /** TicTacToePlayerInfo nickname. */
        public nickname: string;

        /** TicTacToePlayerInfo piece. */
        public piece: proto.TicTacToePiece;

        /** TicTacToePlayerInfo online. */
        public online: boolean;

        /**
         * Creates a new TicTacToePlayerInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToePlayerInfo instance
         */
        public static create(properties?: proto.ITicTacToePlayerInfo): proto.TicTacToePlayerInfo;

        /**
         * Encodes the specified TicTacToePlayerInfo message. Does not implicitly {@link proto.TicTacToePlayerInfo.verify|verify} messages.
         * @param message TicTacToePlayerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToePlayerInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToePlayerInfo message, length delimited. Does not implicitly {@link proto.TicTacToePlayerInfo.verify|verify} messages.
         * @param message TicTacToePlayerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToePlayerInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToePlayerInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToePlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToePlayerInfo;

        /**
         * Decodes a TicTacToePlayerInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToePlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToePlayerInfo;

        /**
         * Verifies a TicTacToePlayerInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToePlayerInfo message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToePlayerInfo
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToePlayerInfo;

        /**
         * Creates a plain object from a TicTacToePlayerInfo message. Also converts values to other types if specified.
         * @param message TicTacToePlayerInfo
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToePlayerInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToePlayerInfo to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToePlayerInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TicTacToeRecordBrief. */
    interface ITicTacToeRecordBrief {

        /** TicTacToeRecordBrief recordId */
        recordId?: (number|Long|null);

        /** TicTacToeRecordBrief xPlayerId */
        xPlayerId?: (number|Long|null);

        /** TicTacToeRecordBrief xNickname */
        xNickname?: (string|null);

        /** TicTacToeRecordBrief oPlayerId */
        oPlayerId?: (number|Long|null);

        /** TicTacToeRecordBrief oNickname */
        oNickname?: (string|null);

        /** TicTacToeRecordBrief winnerPlayerId */
        winnerPlayerId?: (number|Long|null);

        /** TicTacToeRecordBrief winnerPiece */
        winnerPiece?: (proto.TicTacToePiece|null);

        /** TicTacToeRecordBrief reason */
        reason?: (proto.TicTacToeGameOverReason|null);

        /** TicTacToeRecordBrief totalMoves */
        totalMoves?: (number|null);

        /** TicTacToeRecordBrief startedAtMillis */
        startedAtMillis?: (number|Long|null);

        /** TicTacToeRecordBrief endedAtMillis */
        endedAtMillis?: (number|Long|null);
    }

    /** Represents a TicTacToeRecordBrief. */
    class TicTacToeRecordBrief implements ITicTacToeRecordBrief {

        /**
         * Constructs a new TicTacToeRecordBrief.
         * @param [properties] Properties to set
         */
        constructor(properties?: proto.ITicTacToeRecordBrief);

        /** TicTacToeRecordBrief recordId. */
        public recordId: (number|Long);

        /** TicTacToeRecordBrief xPlayerId. */
        public xPlayerId: (number|Long);

        /** TicTacToeRecordBrief xNickname. */
        public xNickname: string;

        /** TicTacToeRecordBrief oPlayerId. */
        public oPlayerId: (number|Long);

        /** TicTacToeRecordBrief oNickname. */
        public oNickname: string;

        /** TicTacToeRecordBrief winnerPlayerId. */
        public winnerPlayerId: (number|Long);

        /** TicTacToeRecordBrief winnerPiece. */
        public winnerPiece: proto.TicTacToePiece;

        /** TicTacToeRecordBrief reason. */
        public reason: proto.TicTacToeGameOverReason;

        /** TicTacToeRecordBrief totalMoves. */
        public totalMoves: number;

        /** TicTacToeRecordBrief startedAtMillis. */
        public startedAtMillis: (number|Long);

        /** TicTacToeRecordBrief endedAtMillis. */
        public endedAtMillis: (number|Long);

        /**
         * Creates a new TicTacToeRecordBrief instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TicTacToeRecordBrief instance
         */
        public static create(properties?: proto.ITicTacToeRecordBrief): proto.TicTacToeRecordBrief;

        /**
         * Encodes the specified TicTacToeRecordBrief message. Does not implicitly {@link proto.TicTacToeRecordBrief.verify|verify} messages.
         * @param message TicTacToeRecordBrief message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: proto.ITicTacToeRecordBrief, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TicTacToeRecordBrief message, length delimited. Does not implicitly {@link proto.TicTacToeRecordBrief.verify|verify} messages.
         * @param message TicTacToeRecordBrief message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: proto.ITicTacToeRecordBrief, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TicTacToeRecordBrief message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TicTacToeRecordBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): proto.TicTacToeRecordBrief;

        /**
         * Decodes a TicTacToeRecordBrief message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TicTacToeRecordBrief
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): proto.TicTacToeRecordBrief;

        /**
         * Verifies a TicTacToeRecordBrief message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TicTacToeRecordBrief message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TicTacToeRecordBrief
         */
        public static fromObject(object: { [k: string]: any }): proto.TicTacToeRecordBrief;

        /**
         * Creates a plain object from a TicTacToeRecordBrief message. Also converts values to other types if specified.
         * @param message TicTacToeRecordBrief
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: proto.TicTacToeRecordBrief, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TicTacToeRecordBrief to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TicTacToeRecordBrief
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}
