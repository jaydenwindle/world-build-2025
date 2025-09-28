import {
  createUseReadContract,
  createUseWriteContract,
  createUseSimulateContract,
  createUseWatchContractEvent,
} from 'wagmi/codegen'

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// DeployPermit2
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const deployPermit2Abi = [
  {
    type: 'function',
    inputs: [],
    name: 'IS_SCRIPT',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'deployPermit2',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'run',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'nonpayable',
  },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ERC20
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const erc20Abi = [
  {
    type: 'function',
    inputs: [],
    name: 'DOMAIN_SEPARATOR',
    outputs: [{ name: 'result', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'spender', internalType: 'address', type: 'address' },
    ],
    name: 'allowance',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'spender', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'owner', internalType: 'address', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'decimals',
    outputs: [{ name: '', internalType: 'uint8', type: 'uint8' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'name',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'owner', internalType: 'address', type: 'address' }],
    name: 'nonces',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'spender', internalType: 'address', type: 'address' },
      { name: 'value', internalType: 'uint256', type: 'uint256' },
      { name: 'deadline', internalType: 'uint256', type: 'uint256' },
      { name: 'v', internalType: 'uint8', type: 'uint8' },
      { name: 'r', internalType: 'bytes32', type: 'bytes32' },
      { name: 's', internalType: 'bytes32', type: 'bytes32' },
    ],
    name: 'permit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'symbol',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'totalSupply',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'transfer',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'transferFrom',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'spender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'Approval',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'from', internalType: 'address', type: 'address', indexed: true },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'Transfer',
  },
  { type: 'error', inputs: [], name: 'AllowanceOverflow' },
  { type: 'error', inputs: [], name: 'AllowanceUnderflow' },
  { type: 'error', inputs: [], name: 'InsufficientAllowance' },
  { type: 'error', inputs: [], name: 'InsufficientBalance' },
  { type: 'error', inputs: [], name: 'InvalidPermit' },
  { type: 'error', inputs: [], name: 'Permit2AllowanceIsFixedAtInfinity' },
  { type: 'error', inputs: [], name: 'PermitExpired' },
  { type: 'error', inputs: [], name: 'TotalSupplyOverflow' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ERC721
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const erc721Abi = [
  {
    type: 'function',
    inputs: [
      { name: 'account', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [{ name: 'owner', internalType: 'address', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'getApproved',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'operator', internalType: 'address', type: 'address' },
    ],
    name: 'isApprovedForAll',
    outputs: [{ name: 'result', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'name',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'ownerOf',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      { name: 'data', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'operator', internalType: 'address', type: 'address' },
      { name: 'isApproved', internalType: 'bool', type: 'bool' },
    ],
    name: 'setApprovalForAll',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'interfaceId', internalType: 'bytes4', type: 'bytes4' }],
    name: 'supportsInterface',
    outputs: [{ name: 'result', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'symbol',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'transferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'account',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
    ],
    name: 'Approval',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'operator',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'isApproved',
        internalType: 'bool',
        type: 'bool',
        indexed: false,
      },
    ],
    name: 'ApprovalForAll',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'from', internalType: 'address', type: 'address', indexed: true },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
    ],
    name: 'Transfer',
  },
  { type: 'error', inputs: [], name: 'AccountBalanceOverflow' },
  { type: 'error', inputs: [], name: 'BalanceQueryForZeroAddress' },
  { type: 'error', inputs: [], name: 'NotOwnerNorApproved' },
  { type: 'error', inputs: [], name: 'TokenAlreadyExists' },
  { type: 'error', inputs: [], name: 'TokenDoesNotExist' },
  { type: 'error', inputs: [], name: 'TransferFromIncorrectOwner' },
  { type: 'error', inputs: [], name: 'TransferToNonERC721ReceiverImplementer' },
  { type: 'error', inputs: [], name: 'TransferToZeroAddress' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// IAllowanceTransfer
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const iAllowanceTransferAbi = [
  {
    type: 'function',
    inputs: [],
    name: 'DOMAIN_SEPARATOR',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'user', internalType: 'address', type: 'address' },
      { name: 'token', internalType: 'address', type: 'address' },
      { name: 'spender', internalType: 'address', type: 'address' },
    ],
    name: 'allowance',
    outputs: [
      { name: 'amount', internalType: 'uint160', type: 'uint160' },
      { name: 'expiration', internalType: 'uint48', type: 'uint48' },
      { name: 'nonce', internalType: 'uint48', type: 'uint48' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'token', internalType: 'address', type: 'address' },
      { name: 'spender', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint160', type: 'uint160' },
      { name: 'expiration', internalType: 'uint48', type: 'uint48' },
    ],
    name: 'approve',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'token', internalType: 'address', type: 'address' },
      { name: 'spender', internalType: 'address', type: 'address' },
      { name: 'newNonce', internalType: 'uint48', type: 'uint48' },
    ],
    name: 'invalidateNonces',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'approvals',
        internalType: 'struct IAllowanceTransfer.TokenSpenderPair[]',
        type: 'tuple[]',
        components: [
          { name: 'token', internalType: 'address', type: 'address' },
          { name: 'spender', internalType: 'address', type: 'address' },
        ],
      },
    ],
    name: 'lockdown',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      {
        name: 'permitBatch',
        internalType: 'struct IAllowanceTransfer.PermitBatch',
        type: 'tuple',
        components: [
          {
            name: 'details',
            internalType: 'struct IAllowanceTransfer.PermitDetails[]',
            type: 'tuple[]',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint160', type: 'uint160' },
              { name: 'expiration', internalType: 'uint48', type: 'uint48' },
              { name: 'nonce', internalType: 'uint48', type: 'uint48' },
            ],
          },
          { name: 'spender', internalType: 'address', type: 'address' },
          { name: 'sigDeadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'permit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      {
        name: 'permitSingle',
        internalType: 'struct IAllowanceTransfer.PermitSingle',
        type: 'tuple',
        components: [
          {
            name: 'details',
            internalType: 'struct IAllowanceTransfer.PermitDetails',
            type: 'tuple',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint160', type: 'uint160' },
              { name: 'expiration', internalType: 'uint48', type: 'uint48' },
              { name: 'nonce', internalType: 'uint48', type: 'uint48' },
            ],
          },
          { name: 'spender', internalType: 'address', type: 'address' },
          { name: 'sigDeadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'permit',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'transferDetails',
        internalType: 'struct IAllowanceTransfer.AllowanceTransferDetails[]',
        type: 'tuple[]',
        components: [
          { name: 'from', internalType: 'address', type: 'address' },
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'amount', internalType: 'uint160', type: 'uint160' },
          { name: 'token', internalType: 'address', type: 'address' },
        ],
      },
    ],
    name: 'transferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint160', type: 'uint160' },
      { name: 'token', internalType: 'address', type: 'address' },
    ],
    name: 'transferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'token',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'spender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint160',
        type: 'uint160',
        indexed: false,
      },
      {
        name: 'expiration',
        internalType: 'uint48',
        type: 'uint48',
        indexed: false,
      },
    ],
    name: 'Approval',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'token',
        internalType: 'address',
        type: 'address',
        indexed: false,
      },
      {
        name: 'spender',
        internalType: 'address',
        type: 'address',
        indexed: false,
      },
    ],
    name: 'Lockdown',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'token',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'spender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'newNonce',
        internalType: 'uint48',
        type: 'uint48',
        indexed: false,
      },
      {
        name: 'oldNonce',
        internalType: 'uint48',
        type: 'uint48',
        indexed: false,
      },
    ],
    name: 'NonceInvalidation',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'token',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'spender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint160',
        type: 'uint160',
        indexed: false,
      },
      {
        name: 'expiration',
        internalType: 'uint48',
        type: 'uint48',
        indexed: false,
      },
      { name: 'nonce', internalType: 'uint48', type: 'uint48', indexed: false },
    ],
    name: 'Permit',
  },
  {
    type: 'error',
    inputs: [{ name: 'deadline', internalType: 'uint256', type: 'uint256' }],
    name: 'AllowanceExpired',
  },
  { type: 'error', inputs: [], name: 'ExcessiveInvalidation' },
  {
    type: 'error',
    inputs: [{ name: 'amount', internalType: 'uint256', type: 'uint256' }],
    name: 'InsufficientAllowance',
  },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// IEIP712
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const ieip712Abi = [
  {
    type: 'function',
    inputs: [],
    name: 'DOMAIN_SEPARATOR',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// IMulticall3
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const iMulticall3Abi = [
  {
    type: 'function',
    inputs: [
      {
        name: 'calls',
        internalType: 'struct IMulticall3.Call[]',
        type: 'tuple[]',
        components: [
          { name: 'target', internalType: 'address', type: 'address' },
          { name: 'callData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'aggregate',
    outputs: [
      { name: 'blockNumber', internalType: 'uint256', type: 'uint256' },
      { name: 'returnData', internalType: 'bytes[]', type: 'bytes[]' },
    ],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'calls',
        internalType: 'struct IMulticall3.Call3[]',
        type: 'tuple[]',
        components: [
          { name: 'target', internalType: 'address', type: 'address' },
          { name: 'allowFailure', internalType: 'bool', type: 'bool' },
          { name: 'callData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'aggregate3',
    outputs: [
      {
        name: 'returnData',
        internalType: 'struct IMulticall3.Result[]',
        type: 'tuple[]',
        components: [
          { name: 'success', internalType: 'bool', type: 'bool' },
          { name: 'returnData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'calls',
        internalType: 'struct IMulticall3.Call3Value[]',
        type: 'tuple[]',
        components: [
          { name: 'target', internalType: 'address', type: 'address' },
          { name: 'allowFailure', internalType: 'bool', type: 'bool' },
          { name: 'value', internalType: 'uint256', type: 'uint256' },
          { name: 'callData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'aggregate3Value',
    outputs: [
      {
        name: 'returnData',
        internalType: 'struct IMulticall3.Result[]',
        type: 'tuple[]',
        components: [
          { name: 'success', internalType: 'bool', type: 'bool' },
          { name: 'returnData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'calls',
        internalType: 'struct IMulticall3.Call[]',
        type: 'tuple[]',
        components: [
          { name: 'target', internalType: 'address', type: 'address' },
          { name: 'callData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'blockAndAggregate',
    outputs: [
      { name: 'blockNumber', internalType: 'uint256', type: 'uint256' },
      { name: 'blockHash', internalType: 'bytes32', type: 'bytes32' },
      {
        name: 'returnData',
        internalType: 'struct IMulticall3.Result[]',
        type: 'tuple[]',
        components: [
          { name: 'success', internalType: 'bool', type: 'bool' },
          { name: 'returnData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getBasefee',
    outputs: [{ name: 'basefee', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'blockNumber', internalType: 'uint256', type: 'uint256' }],
    name: 'getBlockHash',
    outputs: [{ name: 'blockHash', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getBlockNumber',
    outputs: [
      { name: 'blockNumber', internalType: 'uint256', type: 'uint256' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getChainId',
    outputs: [{ name: 'chainid', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getCurrentBlockCoinbase',
    outputs: [{ name: 'coinbase', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getCurrentBlockDifficulty',
    outputs: [{ name: 'difficulty', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getCurrentBlockGasLimit',
    outputs: [{ name: 'gaslimit', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getCurrentBlockTimestamp',
    outputs: [{ name: 'timestamp', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'addr', internalType: 'address', type: 'address' }],
    name: 'getEthBalance',
    outputs: [{ name: 'balance', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getLastBlockHash',
    outputs: [{ name: 'blockHash', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'requireSuccess', internalType: 'bool', type: 'bool' },
      {
        name: 'calls',
        internalType: 'struct IMulticall3.Call[]',
        type: 'tuple[]',
        components: [
          { name: 'target', internalType: 'address', type: 'address' },
          { name: 'callData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'tryAggregate',
    outputs: [
      {
        name: 'returnData',
        internalType: 'struct IMulticall3.Result[]',
        type: 'tuple[]',
        components: [
          { name: 'success', internalType: 'bool', type: 'bool' },
          { name: 'returnData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'requireSuccess', internalType: 'bool', type: 'bool' },
      {
        name: 'calls',
        internalType: 'struct IMulticall3.Call[]',
        type: 'tuple[]',
        components: [
          { name: 'target', internalType: 'address', type: 'address' },
          { name: 'callData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    name: 'tryBlockAndAggregate',
    outputs: [
      { name: 'blockNumber', internalType: 'uint256', type: 'uint256' },
      { name: 'blockHash', internalType: 'bytes32', type: 'bytes32' },
      {
        name: 'returnData',
        internalType: 'struct IMulticall3.Result[]',
        type: 'tuple[]',
        components: [
          { name: 'success', internalType: 'bool', type: 'bool' },
          { name: 'returnData', internalType: 'bytes', type: 'bytes' },
        ],
      },
    ],
    stateMutability: 'payable',
  },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ISignatureTransfer
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const iSignatureTransferAbi = [
  {
    type: 'function',
    inputs: [],
    name: 'DOMAIN_SEPARATOR',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'wordPos', internalType: 'uint256', type: 'uint256' },
      { name: 'mask', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'invalidateUnorderedNonces',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: '', internalType: 'address', type: 'address' },
      { name: '', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'nonceBitmap',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'permit',
        internalType: 'struct ISignatureTransfer.PermitTransferFrom',
        type: 'tuple',
        components: [
          {
            name: 'permitted',
            internalType: 'struct ISignatureTransfer.TokenPermissions',
            type: 'tuple',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint256', type: 'uint256' },
            ],
          },
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'deadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      {
        name: 'transferDetails',
        internalType: 'struct ISignatureTransfer.SignatureTransferDetails',
        type: 'tuple',
        components: [
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'requestedAmount', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'permitTransferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'permit',
        internalType: 'struct ISignatureTransfer.PermitBatchTransferFrom',
        type: 'tuple',
        components: [
          {
            name: 'permitted',
            internalType: 'struct ISignatureTransfer.TokenPermissions[]',
            type: 'tuple[]',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint256', type: 'uint256' },
            ],
          },
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'deadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      {
        name: 'transferDetails',
        internalType: 'struct ISignatureTransfer.SignatureTransferDetails[]',
        type: 'tuple[]',
        components: [
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'requestedAmount', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'permitTransferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'permit',
        internalType: 'struct ISignatureTransfer.PermitTransferFrom',
        type: 'tuple',
        components: [
          {
            name: 'permitted',
            internalType: 'struct ISignatureTransfer.TokenPermissions',
            type: 'tuple',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint256', type: 'uint256' },
            ],
          },
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'deadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      {
        name: 'transferDetails',
        internalType: 'struct ISignatureTransfer.SignatureTransferDetails',
        type: 'tuple',
        components: [
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'requestedAmount', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'witness', internalType: 'bytes32', type: 'bytes32' },
      { name: 'witnessTypeString', internalType: 'string', type: 'string' },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'permitWitnessTransferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'permit',
        internalType: 'struct ISignatureTransfer.PermitBatchTransferFrom',
        type: 'tuple',
        components: [
          {
            name: 'permitted',
            internalType: 'struct ISignatureTransfer.TokenPermissions[]',
            type: 'tuple[]',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint256', type: 'uint256' },
            ],
          },
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'deadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      {
        name: 'transferDetails',
        internalType: 'struct ISignatureTransfer.SignatureTransferDetails[]',
        type: 'tuple[]',
        components: [
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'requestedAmount', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'witness', internalType: 'bytes32', type: 'bytes32' },
      { name: 'witnessTypeString', internalType: 'string', type: 'string' },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'permitWitnessTransferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'word',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      {
        name: 'mask',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'UnorderedNonceInvalidation',
  },
  {
    type: 'error',
    inputs: [{ name: 'maxAmount', internalType: 'uint256', type: 'uint256' }],
    name: 'InvalidAmount',
  },
  { type: 'error', inputs: [], name: 'LengthMismatch' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// IStore
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const iStoreAbi = [
  {
    type: 'function',
    inputs: [
      { name: 'initialOwner', internalType: 'address', type: 'address' },
    ],
    name: 'initialize',
    outputs: [],
    stateMutability: 'nonpayable',
  },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Initializable
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const initializableAbi = [
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'version',
        internalType: 'uint64',
        type: 'uint64',
        indexed: false,
      },
    ],
    name: 'Initialized',
  },
  { type: 'error', inputs: [], name: 'InvalidInitialization' },
  { type: 'error', inputs: [], name: 'NotInitializing' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// InsecureStore
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const insecureStoreAbi = [
  {
    type: 'constructor',
    inputs: [
      { name: '_multicaller', internalType: 'address', type: 'address' },
      { name: '_permit2', internalType: 'address', type: 'address' },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'account', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [{ name: 'owner', internalType: 'address', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'cancelOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'pendingOwner', internalType: 'address', type: 'address' },
    ],
    name: 'completeOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'contractURI',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'listing',
        internalType: 'struct Store.Listing',
        type: 'tuple',
        components: [
          { name: 'price', internalType: 'uint256', type: 'uint256' },
          { name: 'currency', internalType: 'address', type: 'address' },
          {
            name: 'status',
            internalType: 'enum Store.ListingStatus',
            type: 'uint8',
          },
          { name: 'name', internalType: 'string', type: 'string' },
          { name: 'description', internalType: 'string', type: 'string' },
          { name: 'location', internalType: 'string', type: 'string' },
          { name: 'images', internalType: 'string[]', type: 'string[]' },
          { name: 'videos', internalType: 'string[]', type: 'string[]' },
        ],
      },
    ],
    name: 'create',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'forfeitStake',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'getApproved',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'staker', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'getStake',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'initialOwner', internalType: 'address', type: 'address' },
    ],
    name: 'initialize',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'operator', internalType: 'address', type: 'address' },
    ],
    name: 'isApprovedForAll',
    outputs: [{ name: 'result', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    name: 'listings',
    outputs: [
      { name: 'price', internalType: 'uint256', type: 'uint256' },
      { name: 'currency', internalType: 'address', type: 'address' },
      {
        name: 'status',
        internalType: 'enum Store.ListingStatus',
        type: 'uint8',
      },
      { name: 'name', internalType: 'string', type: 'string' },
      { name: 'description', internalType: 'string', type: 'string' },
      { name: 'location', internalType: 'string', type: 'string' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'name',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'owner',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'address', type: 'address' }],
    name: 'ownerBalance',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'ownerOf',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'pendingOwner', internalType: 'address', type: 'address' },
    ],
    name: 'ownershipHandoverExpiresAt',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'renounceOwnership',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'requestOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      { name: 'data', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'operator', internalType: 'address', type: 'address' },
      { name: 'isApproved', internalType: 'bool', type: 'bool' },
    ],
    name: 'setApprovalForAll',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'newContractURI', internalType: 'string', type: 'string' },
    ],
    name: 'setContractURI',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'newName', internalType: 'string', type: 'string' }],
    name: 'setStoreName',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      {
        name: 'permit',
        internalType: 'struct ISignatureTransfer.PermitTransferFrom',
        type: 'tuple',
        components: [
          {
            name: 'permitted',
            internalType: 'struct ISignatureTransfer.TokenPermissions',
            type: 'tuple',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint256', type: 'uint256' },
            ],
          },
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'deadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      {
        name: 'transferDetails',
        internalType: 'struct ISignatureTransfer.SignatureTransferDetails',
        type: 'tuple',
        components: [
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'requestedAmount', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'stake',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: '', internalType: 'address', type: 'address' },
      { name: '', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'stakes',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'interfaceId', internalType: 'bytes4', type: 'bytes4' }],
    name: 'supportsInterface',
    outputs: [{ name: 'result', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'symbol',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'totalSupply',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'transferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [{ name: 'newOwner', internalType: 'address', type: 'address' }],
    name: 'transferOwnership',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      {
        name: 'listing',
        internalType: 'struct Store.Listing',
        type: 'tuple',
        components: [
          { name: 'price', internalType: 'uint256', type: 'uint256' },
          { name: 'currency', internalType: 'address', type: 'address' },
          {
            name: 'status',
            internalType: 'enum Store.ListingStatus',
            type: 'uint8',
          },
          { name: 'name', internalType: 'string', type: 'string' },
          { name: 'description', internalType: 'string', type: 'string' },
          { name: 'location', internalType: 'string', type: 'string' },
          { name: 'images', internalType: 'string[]', type: 'string[]' },
          { name: 'videos', internalType: 'string[]', type: 'string[]' },
        ],
      },
    ],
    name: 'update',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'version',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'pure',
  },
  {
    type: 'function',
    inputs: [
      { name: 'currency', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'withdrawBalance',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'withdrawStake',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'account',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
    ],
    name: 'Approval',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'operator',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'isApproved',
        internalType: 'bool',
        type: 'bool',
        indexed: false,
      },
    ],
    name: 'ApprovalForAll',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'version',
        internalType: 'uint64',
        type: 'uint64',
        indexed: false,
      },
    ],
    name: 'Initialized',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_tokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MetadataUpdate',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'OwnerWithdrawal',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'pendingOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipHandoverCanceled',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'pendingOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipHandoverRequested',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'oldOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'newOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipTransferred',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'user', internalType: 'address', type: 'address', indexed: true },
      {
        name: 'tokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'StakeForfeited',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'user', internalType: 'address', type: 'address', indexed: true },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'Staked',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'from', internalType: 'address', type: 'address', indexed: true },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
    ],
    name: 'Transfer',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'user', internalType: 'address', type: 'address', indexed: true },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'Unstaked',
  },
  { type: 'error', inputs: [], name: 'AccountBalanceOverflow' },
  { type: 'error', inputs: [], name: 'AlreadyInitialized' },
  { type: 'error', inputs: [], name: 'BalanceQueryForZeroAddress' },
  { type: 'error', inputs: [], name: 'InsufficientStake' },
  { type: 'error', inputs: [], name: 'InvalidAmount' },
  { type: 'error', inputs: [], name: 'InvalidCurrency' },
  { type: 'error', inputs: [], name: 'InvalidInitialization' },
  { type: 'error', inputs: [], name: 'InvalidRecipient' },
  { type: 'error', inputs: [], name: 'NewOwnerIsZeroAddress' },
  { type: 'error', inputs: [], name: 'NoHandoverRequest' },
  { type: 'error', inputs: [], name: 'NotInitializing' },
  { type: 'error', inputs: [], name: 'NotOwnerNorApproved' },
  { type: 'error', inputs: [], name: 'Reentrancy' },
  { type: 'error', inputs: [], name: 'TokenAlreadyExists' },
  { type: 'error', inputs: [], name: 'TokenDoesNotExist' },
  { type: 'error', inputs: [], name: 'TransferFromIncorrectOwner' },
  { type: 'error', inputs: [], name: 'TransferToNonERC721ReceiverImplementer' },
  { type: 'error', inputs: [], name: 'TransferToZeroAddress' },
  { type: 'error', inputs: [], name: 'Unauthorized' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// InsecureStoreFactory
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const insecureStoreFactoryAbi = [
  {
    type: 'constructor',
    inputs: [
      {
        name: '_storeImplementation',
        internalType: 'address',
        type: 'address',
      },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'salt', internalType: 'bytes32', type: 'bytes32' },
    ],
    name: 'createStore',
    outputs: [{ name: 'store', internalType: 'address', type: 'address' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'salt', internalType: 'bytes32', type: 'bytes32' },
    ],
    name: 'getStoreAddress',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'implementation',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'version',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'pure',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'store',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'salt', internalType: 'bytes32', type: 'bytes32', indexed: true },
    ],
    name: 'StoreCreated',
  },
  { type: 'error', inputs: [], name: 'StoreAlreadyExists' },
] as const

export const insecureStoreFactoryAddress =
  '0x3523D6D19FfC7C9548c3547b00BEFC7e24eB61C6' as const

export const insecureStoreFactoryConfig = {
  address: insecureStoreFactoryAddress,
  abi: insecureStoreFactoryAbi,
} as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// LibClone
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const libCloneAbi = [
  { type: 'error', inputs: [], name: 'DeploymentFailed' },
  { type: 'error', inputs: [], name: 'ETHTransferFailed' },
  { type: 'error', inputs: [], name: 'SaltDoesNotStartWith' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// LibString
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const libStringAbi = [
  { type: 'error', inputs: [], name: 'HexLengthInsufficient' },
  { type: 'error', inputs: [], name: 'StringNot7BitASCII' },
  { type: 'error', inputs: [], name: 'TooBigForSmallString' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// MulticallerWithSender
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const multicallerWithSenderAbi = [
  { type: 'constructor', inputs: [], stateMutability: 'payable' },
  { type: 'receive', stateMutability: 'payable' },
  {
    type: 'function',
    inputs: [
      { name: 'targets', internalType: 'address[]', type: 'address[]' },
      { name: 'data', internalType: 'bytes[]', type: 'bytes[]' },
      { name: 'values', internalType: 'uint256[]', type: 'uint256[]' },
    ],
    name: 'aggregateWithSender',
    outputs: [{ name: '', internalType: 'bytes[]', type: 'bytes[]' }],
    stateMutability: 'payable',
  },
  { type: 'error', inputs: [], name: 'ArrayLengthsMismatch' },
  { type: 'error', inputs: [], name: 'Reentrancy' },
] as const

export const multicallerWithSenderAddress =
  '0xEfBafCEae9cb3404f79dD470f7e0ef0a8994e990' as const

export const multicallerWithSenderConfig = {
  address: multicallerWithSenderAddress,
  abi: multicallerWithSenderAbi,
} as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Ownable
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const ownableAbi = [
  {
    type: 'function',
    inputs: [],
    name: 'cancelOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'pendingOwner', internalType: 'address', type: 'address' },
    ],
    name: 'completeOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'owner',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'pendingOwner', internalType: 'address', type: 'address' },
    ],
    name: 'ownershipHandoverExpiresAt',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'renounceOwnership',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'requestOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [{ name: 'newOwner', internalType: 'address', type: 'address' }],
    name: 'transferOwnership',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'pendingOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipHandoverCanceled',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'pendingOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipHandoverRequested',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'oldOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'newOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipTransferred',
  },
  { type: 'error', inputs: [], name: 'AlreadyInitialized' },
  { type: 'error', inputs: [], name: 'NewOwnerIsZeroAddress' },
  { type: 'error', inputs: [], name: 'NoHandoverRequest' },
  { type: 'error', inputs: [], name: 'Unauthorized' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// PermitSignature
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const permitSignatureAbi = [
  {
    type: 'function',
    inputs: [],
    name: '_PERMIT_BATCH_TRANSFER_FROM_TYPEHASH',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: '_PERMIT_BATCH_TYPEHASH',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: '_PERMIT_DETAILS_TYPEHASH',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: '_PERMIT_SINGLE_TYPEHASH',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: '_PERMIT_TRANSFER_FROM_TYPEHASH',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: '_TOKEN_PERMISSIONS_TYPEHASH',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ReentrancyGuard
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const reentrancyGuardAbi = [
  { type: 'error', inputs: [], name: 'Reentrancy' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// SafeTransferLib
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const safeTransferLibAbi = [
  { type: 'error', inputs: [], name: 'ApproveFailed' },
  { type: 'error', inputs: [], name: 'ETHTransferFailed' },
  { type: 'error', inputs: [], name: 'Permit2AmountOverflow' },
  { type: 'error', inputs: [], name: 'Permit2ApproveFailed' },
  { type: 'error', inputs: [], name: 'Permit2Failed' },
  { type: 'error', inputs: [], name: 'Permit2LockdownFailed' },
  { type: 'error', inputs: [], name: 'TotalSupplyQueryFailed' },
  { type: 'error', inputs: [], name: 'TransferFailed' },
  { type: 'error', inputs: [], name: 'TransferFromFailed' },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Store
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const storeAbi = [
  {
    type: 'constructor',
    inputs: [
      { name: '_multicaller', internalType: 'address', type: 'address' },
      { name: '_permit2', internalType: 'address', type: 'address' },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'account', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [{ name: 'owner', internalType: 'address', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'cancelOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'pendingOwner', internalType: 'address', type: 'address' },
    ],
    name: 'completeOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'contractURI',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: 'listing',
        internalType: 'struct Store.Listing',
        type: 'tuple',
        components: [
          { name: 'price', internalType: 'uint256', type: 'uint256' },
          { name: 'currency', internalType: 'address', type: 'address' },
          {
            name: 'status',
            internalType: 'enum Store.ListingStatus',
            type: 'uint8',
          },
          { name: 'name', internalType: 'string', type: 'string' },
          { name: 'description', internalType: 'string', type: 'string' },
          { name: 'location', internalType: 'string', type: 'string' },
          { name: 'images', internalType: 'string[]', type: 'string[]' },
          { name: 'videos', internalType: 'string[]', type: 'string[]' },
        ],
      },
    ],
    name: 'create',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'forfeitStake',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'getApproved',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'staker', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'getStake',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'initialOwner', internalType: 'address', type: 'address' },
    ],
    name: 'initialize',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'operator', internalType: 'address', type: 'address' },
    ],
    name: 'isApprovedForAll',
    outputs: [{ name: 'result', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    name: 'listings',
    outputs: [
      { name: 'price', internalType: 'uint256', type: 'uint256' },
      { name: 'currency', internalType: 'address', type: 'address' },
      {
        name: 'status',
        internalType: 'enum Store.ListingStatus',
        type: 'uint8',
      },
      { name: 'name', internalType: 'string', type: 'string' },
      { name: 'description', internalType: 'string', type: 'string' },
      { name: 'location', internalType: 'string', type: 'string' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'name',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'owner',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'address', type: 'address' }],
    name: 'ownerBalance',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'ownerOf',
    outputs: [{ name: 'result', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'pendingOwner', internalType: 'address', type: 'address' },
    ],
    name: 'ownershipHandoverExpiresAt',
    outputs: [{ name: 'result', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'renounceOwnership',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'requestOwnershipHandover',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      { name: 'data', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'operator', internalType: 'address', type: 'address' },
      { name: 'isApproved', internalType: 'bool', type: 'bool' },
    ],
    name: 'setApprovalForAll',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'newContractURI', internalType: 'string', type: 'string' },
    ],
    name: 'setContractURI',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'newName', internalType: 'string', type: 'string' }],
    name: 'setStoreName',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      {
        name: 'permit',
        internalType: 'struct ISignatureTransfer.PermitTransferFrom',
        type: 'tuple',
        components: [
          {
            name: 'permitted',
            internalType: 'struct ISignatureTransfer.TokenPermissions',
            type: 'tuple',
            components: [
              { name: 'token', internalType: 'address', type: 'address' },
              { name: 'amount', internalType: 'uint256', type: 'uint256' },
            ],
          },
          { name: 'nonce', internalType: 'uint256', type: 'uint256' },
          { name: 'deadline', internalType: 'uint256', type: 'uint256' },
        ],
      },
      {
        name: 'transferDetails',
        internalType: 'struct ISignatureTransfer.SignatureTransferDetails',
        type: 'tuple',
        components: [
          { name: 'to', internalType: 'address', type: 'address' },
          { name: 'requestedAmount', internalType: 'uint256', type: 'uint256' },
        ],
      },
      { name: 'signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'stake',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: '', internalType: 'address', type: 'address' },
      { name: '', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'stakes',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'interfaceId', internalType: 'bytes4', type: 'bytes4' }],
    name: 'supportsInterface',
    outputs: [{ name: 'result', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'symbol',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'id', internalType: 'uint256', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'totalSupply',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'id', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'transferFrom',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [{ name: 'newOwner', internalType: 'address', type: 'address' }],
    name: 'transferOwnership',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      {
        name: 'listing',
        internalType: 'struct Store.Listing',
        type: 'tuple',
        components: [
          { name: 'price', internalType: 'uint256', type: 'uint256' },
          { name: 'currency', internalType: 'address', type: 'address' },
          {
            name: 'status',
            internalType: 'enum Store.ListingStatus',
            type: 'uint8',
          },
          { name: 'name', internalType: 'string', type: 'string' },
          { name: 'description', internalType: 'string', type: 'string' },
          { name: 'location', internalType: 'string', type: 'string' },
          { name: 'images', internalType: 'string[]', type: 'string[]' },
          { name: 'videos', internalType: 'string[]', type: 'string[]' },
        ],
      },
    ],
    name: 'update',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'version',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'pure',
  },
  {
    type: 'function',
    inputs: [
      { name: 'currency', internalType: 'address', type: 'address' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'withdrawBalance',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'id', internalType: 'uint256', type: 'uint256' },
      { name: 'amount', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'withdrawStake',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'account',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
    ],
    name: 'Approval',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'operator',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'isApproved',
        internalType: 'bool',
        type: 'bool',
        indexed: false,
      },
    ],
    name: 'ApprovalForAll',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'version',
        internalType: 'uint64',
        type: 'uint64',
        indexed: false,
      },
    ],
    name: 'Initialized',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_tokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'MetadataUpdate',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'OwnerWithdrawal',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'pendingOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipHandoverCanceled',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'pendingOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipHandoverRequested',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'oldOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'newOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipTransferred',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'user', internalType: 'address', type: 'address', indexed: true },
      {
        name: 'tokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'StakeForfeited',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'user', internalType: 'address', type: 'address', indexed: true },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'Staked',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'from', internalType: 'address', type: 'address', indexed: true },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
    ],
    name: 'Transfer',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'user', internalType: 'address', type: 'address', indexed: true },
      { name: 'id', internalType: 'uint256', type: 'uint256', indexed: true },
      {
        name: 'currency',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'amount',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
    ],
    name: 'Unstaked',
  },
  { type: 'error', inputs: [], name: 'AccountBalanceOverflow' },
  { type: 'error', inputs: [], name: 'AlreadyInitialized' },
  { type: 'error', inputs: [], name: 'BalanceQueryForZeroAddress' },
  { type: 'error', inputs: [], name: 'InsufficientStake' },
  { type: 'error', inputs: [], name: 'InvalidAmount' },
  { type: 'error', inputs: [], name: 'InvalidCurrency' },
  { type: 'error', inputs: [], name: 'InvalidInitialization' },
  { type: 'error', inputs: [], name: 'InvalidRecipient' },
  { type: 'error', inputs: [], name: 'NewOwnerIsZeroAddress' },
  { type: 'error', inputs: [], name: 'NoHandoverRequest' },
  { type: 'error', inputs: [], name: 'NotInitializing' },
  { type: 'error', inputs: [], name: 'NotOwnerNorApproved' },
  { type: 'error', inputs: [], name: 'Reentrancy' },
  { type: 'error', inputs: [], name: 'TokenAlreadyExists' },
  { type: 'error', inputs: [], name: 'TokenDoesNotExist' },
  { type: 'error', inputs: [], name: 'TransferFromIncorrectOwner' },
  { type: 'error', inputs: [], name: 'TransferToNonERC721ReceiverImplementer' },
  { type: 'error', inputs: [], name: 'TransferToZeroAddress' },
  { type: 'error', inputs: [], name: 'Unauthorized' },
] as const

export const storeAddress =
  '0x7ad45C5670160Cb13c6C8cBD22d09A30D08b1c2a' as const

export const storeConfig = { address: storeAddress, abi: storeAbi } as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// StoreFactory
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const storeFactoryAbi = [
  {
    type: 'constructor',
    inputs: [
      {
        name: '_storeImplementation',
        internalType: 'address',
        type: 'address',
      },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'salt', internalType: 'bytes32', type: 'bytes32' },
    ],
    name: 'createStore',
    outputs: [{ name: 'store', internalType: 'address', type: 'address' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'salt', internalType: 'bytes32', type: 'bytes32' },
    ],
    name: 'getStoreAddress',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'implementation',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'version',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'pure',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'store',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'salt', internalType: 'bytes32', type: 'bytes32', indexed: true },
    ],
    name: 'StoreCreated',
  },
  { type: 'error', inputs: [], name: 'StoreAlreadyExists' },
] as const

export const storeFactoryAddress =
  '0x28A28343f9b42f2d7691cc8eE9baD676457F4a90' as const

export const storeFactoryConfig = {
  address: storeFactoryAddress,
  abi: storeFactoryAbi,
} as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Versioned
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export const versionedAbi = [
  {
    type: 'function',
    inputs: [],
    name: 'version',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'pure',
  },
] as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// React
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link deployPermit2Abi}__
 */
export const useReadDeployPermit2 = /*#__PURE__*/ createUseReadContract({
  abi: deployPermit2Abi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link deployPermit2Abi}__ and `functionName` set to `"IS_SCRIPT"`
 */
export const useReadDeployPermit2IsScript = /*#__PURE__*/ createUseReadContract(
  { abi: deployPermit2Abi, functionName: 'IS_SCRIPT' },
)

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link deployPermit2Abi}__
 */
export const useWriteDeployPermit2 = /*#__PURE__*/ createUseWriteContract({
  abi: deployPermit2Abi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link deployPermit2Abi}__ and `functionName` set to `"deployPermit2"`
 */
export const useWriteDeployPermit2DeployPermit2 =
  /*#__PURE__*/ createUseWriteContract({
    abi: deployPermit2Abi,
    functionName: 'deployPermit2',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link deployPermit2Abi}__ and `functionName` set to `"run"`
 */
export const useWriteDeployPermit2Run = /*#__PURE__*/ createUseWriteContract({
  abi: deployPermit2Abi,
  functionName: 'run',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link deployPermit2Abi}__
 */
export const useSimulateDeployPermit2 = /*#__PURE__*/ createUseSimulateContract(
  { abi: deployPermit2Abi },
)

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link deployPermit2Abi}__ and `functionName` set to `"deployPermit2"`
 */
export const useSimulateDeployPermit2DeployPermit2 =
  /*#__PURE__*/ createUseSimulateContract({
    abi: deployPermit2Abi,
    functionName: 'deployPermit2',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link deployPermit2Abi}__ and `functionName` set to `"run"`
 */
export const useSimulateDeployPermit2Run =
  /*#__PURE__*/ createUseSimulateContract({
    abi: deployPermit2Abi,
    functionName: 'run',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__
 */
export const useReadErc20 = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"DOMAIN_SEPARATOR"`
 */
export const useReadErc20DomainSeparator = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'DOMAIN_SEPARATOR',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"allowance"`
 */
export const useReadErc20Allowance = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'allowance',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"balanceOf"`
 */
export const useReadErc20BalanceOf = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'balanceOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"decimals"`
 */
export const useReadErc20Decimals = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'decimals',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"name"`
 */
export const useReadErc20Name = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'name',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"nonces"`
 */
export const useReadErc20Nonces = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'nonces',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"symbol"`
 */
export const useReadErc20Symbol = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'symbol',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"totalSupply"`
 */
export const useReadErc20TotalSupply = /*#__PURE__*/ createUseReadContract({
  abi: erc20Abi,
  functionName: 'totalSupply',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc20Abi}__
 */
export const useWriteErc20 = /*#__PURE__*/ createUseWriteContract({
  abi: erc20Abi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"approve"`
 */
export const useWriteErc20Approve = /*#__PURE__*/ createUseWriteContract({
  abi: erc20Abi,
  functionName: 'approve',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"permit"`
 */
export const useWriteErc20Permit = /*#__PURE__*/ createUseWriteContract({
  abi: erc20Abi,
  functionName: 'permit',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"transfer"`
 */
export const useWriteErc20Transfer = /*#__PURE__*/ createUseWriteContract({
  abi: erc20Abi,
  functionName: 'transfer',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"transferFrom"`
 */
export const useWriteErc20TransferFrom = /*#__PURE__*/ createUseWriteContract({
  abi: erc20Abi,
  functionName: 'transferFrom',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc20Abi}__
 */
export const useSimulateErc20 = /*#__PURE__*/ createUseSimulateContract({
  abi: erc20Abi,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"approve"`
 */
export const useSimulateErc20Approve = /*#__PURE__*/ createUseSimulateContract({
  abi: erc20Abi,
  functionName: 'approve',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"permit"`
 */
export const useSimulateErc20Permit = /*#__PURE__*/ createUseSimulateContract({
  abi: erc20Abi,
  functionName: 'permit',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"transfer"`
 */
export const useSimulateErc20Transfer = /*#__PURE__*/ createUseSimulateContract(
  { abi: erc20Abi, functionName: 'transfer' },
)

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc20Abi}__ and `functionName` set to `"transferFrom"`
 */
export const useSimulateErc20TransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: erc20Abi,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link erc20Abi}__
 */
export const useWatchErc20Event = /*#__PURE__*/ createUseWatchContractEvent({
  abi: erc20Abi,
})

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link erc20Abi}__ and `eventName` set to `"Approval"`
 */
export const useWatchErc20ApprovalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: erc20Abi,
    eventName: 'Approval',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link erc20Abi}__ and `eventName` set to `"Transfer"`
 */
export const useWatchErc20TransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: erc20Abi,
    eventName: 'Transfer',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__
 */
export const useReadErc721 = /*#__PURE__*/ createUseReadContract({
  abi: erc721Abi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"balanceOf"`
 */
export const useReadErc721BalanceOf = /*#__PURE__*/ createUseReadContract({
  abi: erc721Abi,
  functionName: 'balanceOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"getApproved"`
 */
export const useReadErc721GetApproved = /*#__PURE__*/ createUseReadContract({
  abi: erc721Abi,
  functionName: 'getApproved',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"isApprovedForAll"`
 */
export const useReadErc721IsApprovedForAll =
  /*#__PURE__*/ createUseReadContract({
    abi: erc721Abi,
    functionName: 'isApprovedForAll',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"name"`
 */
export const useReadErc721Name = /*#__PURE__*/ createUseReadContract({
  abi: erc721Abi,
  functionName: 'name',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"ownerOf"`
 */
export const useReadErc721OwnerOf = /*#__PURE__*/ createUseReadContract({
  abi: erc721Abi,
  functionName: 'ownerOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"supportsInterface"`
 */
export const useReadErc721SupportsInterface =
  /*#__PURE__*/ createUseReadContract({
    abi: erc721Abi,
    functionName: 'supportsInterface',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"symbol"`
 */
export const useReadErc721Symbol = /*#__PURE__*/ createUseReadContract({
  abi: erc721Abi,
  functionName: 'symbol',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"tokenURI"`
 */
export const useReadErc721TokenUri = /*#__PURE__*/ createUseReadContract({
  abi: erc721Abi,
  functionName: 'tokenURI',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc721Abi}__
 */
export const useWriteErc721 = /*#__PURE__*/ createUseWriteContract({
  abi: erc721Abi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"approve"`
 */
export const useWriteErc721Approve = /*#__PURE__*/ createUseWriteContract({
  abi: erc721Abi,
  functionName: 'approve',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"safeTransferFrom"`
 */
export const useWriteErc721SafeTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: erc721Abi,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"setApprovalForAll"`
 */
export const useWriteErc721SetApprovalForAll =
  /*#__PURE__*/ createUseWriteContract({
    abi: erc721Abi,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"transferFrom"`
 */
export const useWriteErc721TransferFrom = /*#__PURE__*/ createUseWriteContract({
  abi: erc721Abi,
  functionName: 'transferFrom',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc721Abi}__
 */
export const useSimulateErc721 = /*#__PURE__*/ createUseSimulateContract({
  abi: erc721Abi,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"approve"`
 */
export const useSimulateErc721Approve = /*#__PURE__*/ createUseSimulateContract(
  { abi: erc721Abi, functionName: 'approve' },
)

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"safeTransferFrom"`
 */
export const useSimulateErc721SafeTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: erc721Abi,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"setApprovalForAll"`
 */
export const useSimulateErc721SetApprovalForAll =
  /*#__PURE__*/ createUseSimulateContract({
    abi: erc721Abi,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link erc721Abi}__ and `functionName` set to `"transferFrom"`
 */
export const useSimulateErc721TransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: erc721Abi,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link erc721Abi}__
 */
export const useWatchErc721Event = /*#__PURE__*/ createUseWatchContractEvent({
  abi: erc721Abi,
})

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link erc721Abi}__ and `eventName` set to `"Approval"`
 */
export const useWatchErc721ApprovalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: erc721Abi,
    eventName: 'Approval',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link erc721Abi}__ and `eventName` set to `"ApprovalForAll"`
 */
export const useWatchErc721ApprovalForAllEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: erc721Abi,
    eventName: 'ApprovalForAll',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link erc721Abi}__ and `eventName` set to `"Transfer"`
 */
export const useWatchErc721TransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: erc721Abi,
    eventName: 'Transfer',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__
 */
export const useReadIAllowanceTransfer = /*#__PURE__*/ createUseReadContract({
  abi: iAllowanceTransferAbi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"DOMAIN_SEPARATOR"`
 */
export const useReadIAllowanceTransferDomainSeparator =
  /*#__PURE__*/ createUseReadContract({
    abi: iAllowanceTransferAbi,
    functionName: 'DOMAIN_SEPARATOR',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"allowance"`
 */
export const useReadIAllowanceTransferAllowance =
  /*#__PURE__*/ createUseReadContract({
    abi: iAllowanceTransferAbi,
    functionName: 'allowance',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__
 */
export const useWriteIAllowanceTransfer = /*#__PURE__*/ createUseWriteContract({
  abi: iAllowanceTransferAbi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"approve"`
 */
export const useWriteIAllowanceTransferApprove =
  /*#__PURE__*/ createUseWriteContract({
    abi: iAllowanceTransferAbi,
    functionName: 'approve',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"invalidateNonces"`
 */
export const useWriteIAllowanceTransferInvalidateNonces =
  /*#__PURE__*/ createUseWriteContract({
    abi: iAllowanceTransferAbi,
    functionName: 'invalidateNonces',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"lockdown"`
 */
export const useWriteIAllowanceTransferLockdown =
  /*#__PURE__*/ createUseWriteContract({
    abi: iAllowanceTransferAbi,
    functionName: 'lockdown',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"permit"`
 */
export const useWriteIAllowanceTransferPermit =
  /*#__PURE__*/ createUseWriteContract({
    abi: iAllowanceTransferAbi,
    functionName: 'permit',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"transferFrom"`
 */
export const useWriteIAllowanceTransferTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: iAllowanceTransferAbi,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__
 */
export const useSimulateIAllowanceTransfer =
  /*#__PURE__*/ createUseSimulateContract({ abi: iAllowanceTransferAbi })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"approve"`
 */
export const useSimulateIAllowanceTransferApprove =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iAllowanceTransferAbi,
    functionName: 'approve',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"invalidateNonces"`
 */
export const useSimulateIAllowanceTransferInvalidateNonces =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iAllowanceTransferAbi,
    functionName: 'invalidateNonces',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"lockdown"`
 */
export const useSimulateIAllowanceTransferLockdown =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iAllowanceTransferAbi,
    functionName: 'lockdown',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"permit"`
 */
export const useSimulateIAllowanceTransferPermit =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iAllowanceTransferAbi,
    functionName: 'permit',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `functionName` set to `"transferFrom"`
 */
export const useSimulateIAllowanceTransferTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iAllowanceTransferAbi,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link iAllowanceTransferAbi}__
 */
export const useWatchIAllowanceTransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({ abi: iAllowanceTransferAbi })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `eventName` set to `"Approval"`
 */
export const useWatchIAllowanceTransferApprovalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: iAllowanceTransferAbi,
    eventName: 'Approval',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `eventName` set to `"Lockdown"`
 */
export const useWatchIAllowanceTransferLockdownEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: iAllowanceTransferAbi,
    eventName: 'Lockdown',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `eventName` set to `"NonceInvalidation"`
 */
export const useWatchIAllowanceTransferNonceInvalidationEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: iAllowanceTransferAbi,
    eventName: 'NonceInvalidation',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link iAllowanceTransferAbi}__ and `eventName` set to `"Permit"`
 */
export const useWatchIAllowanceTransferPermitEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: iAllowanceTransferAbi,
    eventName: 'Permit',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link ieip712Abi}__
 */
export const useReadIeip712 = /*#__PURE__*/ createUseReadContract({
  abi: ieip712Abi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link ieip712Abi}__ and `functionName` set to `"DOMAIN_SEPARATOR"`
 */
export const useReadIeip712DomainSeparator =
  /*#__PURE__*/ createUseReadContract({
    abi: ieip712Abi,
    functionName: 'DOMAIN_SEPARATOR',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__
 */
export const useReadIMulticall3 = /*#__PURE__*/ createUseReadContract({
  abi: iMulticall3Abi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getBasefee"`
 */
export const useReadIMulticall3GetBasefee = /*#__PURE__*/ createUseReadContract(
  { abi: iMulticall3Abi, functionName: 'getBasefee' },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getBlockHash"`
 */
export const useReadIMulticall3GetBlockHash =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getBlockHash',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getBlockNumber"`
 */
export const useReadIMulticall3GetBlockNumber =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getBlockNumber',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getChainId"`
 */
export const useReadIMulticall3GetChainId = /*#__PURE__*/ createUseReadContract(
  { abi: iMulticall3Abi, functionName: 'getChainId' },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getCurrentBlockCoinbase"`
 */
export const useReadIMulticall3GetCurrentBlockCoinbase =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getCurrentBlockCoinbase',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getCurrentBlockDifficulty"`
 */
export const useReadIMulticall3GetCurrentBlockDifficulty =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getCurrentBlockDifficulty',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getCurrentBlockGasLimit"`
 */
export const useReadIMulticall3GetCurrentBlockGasLimit =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getCurrentBlockGasLimit',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getCurrentBlockTimestamp"`
 */
export const useReadIMulticall3GetCurrentBlockTimestamp =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getCurrentBlockTimestamp',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getEthBalance"`
 */
export const useReadIMulticall3GetEthBalance =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getEthBalance',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"getLastBlockHash"`
 */
export const useReadIMulticall3GetLastBlockHash =
  /*#__PURE__*/ createUseReadContract({
    abi: iMulticall3Abi,
    functionName: 'getLastBlockHash',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iMulticall3Abi}__
 */
export const useWriteIMulticall3 = /*#__PURE__*/ createUseWriteContract({
  abi: iMulticall3Abi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"aggregate"`
 */
export const useWriteIMulticall3Aggregate =
  /*#__PURE__*/ createUseWriteContract({
    abi: iMulticall3Abi,
    functionName: 'aggregate',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"aggregate3"`
 */
export const useWriteIMulticall3Aggregate3 =
  /*#__PURE__*/ createUseWriteContract({
    abi: iMulticall3Abi,
    functionName: 'aggregate3',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"aggregate3Value"`
 */
export const useWriteIMulticall3Aggregate3Value =
  /*#__PURE__*/ createUseWriteContract({
    abi: iMulticall3Abi,
    functionName: 'aggregate3Value',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"blockAndAggregate"`
 */
export const useWriteIMulticall3BlockAndAggregate =
  /*#__PURE__*/ createUseWriteContract({
    abi: iMulticall3Abi,
    functionName: 'blockAndAggregate',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"tryAggregate"`
 */
export const useWriteIMulticall3TryAggregate =
  /*#__PURE__*/ createUseWriteContract({
    abi: iMulticall3Abi,
    functionName: 'tryAggregate',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"tryBlockAndAggregate"`
 */
export const useWriteIMulticall3TryBlockAndAggregate =
  /*#__PURE__*/ createUseWriteContract({
    abi: iMulticall3Abi,
    functionName: 'tryBlockAndAggregate',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iMulticall3Abi}__
 */
export const useSimulateIMulticall3 = /*#__PURE__*/ createUseSimulateContract({
  abi: iMulticall3Abi,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"aggregate"`
 */
export const useSimulateIMulticall3Aggregate =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iMulticall3Abi,
    functionName: 'aggregate',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"aggregate3"`
 */
export const useSimulateIMulticall3Aggregate3 =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iMulticall3Abi,
    functionName: 'aggregate3',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"aggregate3Value"`
 */
export const useSimulateIMulticall3Aggregate3Value =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iMulticall3Abi,
    functionName: 'aggregate3Value',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"blockAndAggregate"`
 */
export const useSimulateIMulticall3BlockAndAggregate =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iMulticall3Abi,
    functionName: 'blockAndAggregate',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"tryAggregate"`
 */
export const useSimulateIMulticall3TryAggregate =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iMulticall3Abi,
    functionName: 'tryAggregate',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iMulticall3Abi}__ and `functionName` set to `"tryBlockAndAggregate"`
 */
export const useSimulateIMulticall3TryBlockAndAggregate =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iMulticall3Abi,
    functionName: 'tryBlockAndAggregate',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iSignatureTransferAbi}__
 */
export const useReadISignatureTransfer = /*#__PURE__*/ createUseReadContract({
  abi: iSignatureTransferAbi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"DOMAIN_SEPARATOR"`
 */
export const useReadISignatureTransferDomainSeparator =
  /*#__PURE__*/ createUseReadContract({
    abi: iSignatureTransferAbi,
    functionName: 'DOMAIN_SEPARATOR',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"nonceBitmap"`
 */
export const useReadISignatureTransferNonceBitmap =
  /*#__PURE__*/ createUseReadContract({
    abi: iSignatureTransferAbi,
    functionName: 'nonceBitmap',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iSignatureTransferAbi}__
 */
export const useWriteISignatureTransfer = /*#__PURE__*/ createUseWriteContract({
  abi: iSignatureTransferAbi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"invalidateUnorderedNonces"`
 */
export const useWriteISignatureTransferInvalidateUnorderedNonces =
  /*#__PURE__*/ createUseWriteContract({
    abi: iSignatureTransferAbi,
    functionName: 'invalidateUnorderedNonces',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"permitTransferFrom"`
 */
export const useWriteISignatureTransferPermitTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: iSignatureTransferAbi,
    functionName: 'permitTransferFrom',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"permitWitnessTransferFrom"`
 */
export const useWriteISignatureTransferPermitWitnessTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: iSignatureTransferAbi,
    functionName: 'permitWitnessTransferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iSignatureTransferAbi}__
 */
export const useSimulateISignatureTransfer =
  /*#__PURE__*/ createUseSimulateContract({ abi: iSignatureTransferAbi })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"invalidateUnorderedNonces"`
 */
export const useSimulateISignatureTransferInvalidateUnorderedNonces =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iSignatureTransferAbi,
    functionName: 'invalidateUnorderedNonces',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"permitTransferFrom"`
 */
export const useSimulateISignatureTransferPermitTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iSignatureTransferAbi,
    functionName: 'permitTransferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `functionName` set to `"permitWitnessTransferFrom"`
 */
export const useSimulateISignatureTransferPermitWitnessTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iSignatureTransferAbi,
    functionName: 'permitWitnessTransferFrom',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link iSignatureTransferAbi}__
 */
export const useWatchISignatureTransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({ abi: iSignatureTransferAbi })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link iSignatureTransferAbi}__ and `eventName` set to `"UnorderedNonceInvalidation"`
 */
export const useWatchISignatureTransferUnorderedNonceInvalidationEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: iSignatureTransferAbi,
    eventName: 'UnorderedNonceInvalidation',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iStoreAbi}__
 */
export const useWriteIStore = /*#__PURE__*/ createUseWriteContract({
  abi: iStoreAbi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link iStoreAbi}__ and `functionName` set to `"initialize"`
 */
export const useWriteIStoreInitialize = /*#__PURE__*/ createUseWriteContract({
  abi: iStoreAbi,
  functionName: 'initialize',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iStoreAbi}__
 */
export const useSimulateIStore = /*#__PURE__*/ createUseSimulateContract({
  abi: iStoreAbi,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link iStoreAbi}__ and `functionName` set to `"initialize"`
 */
export const useSimulateIStoreInitialize =
  /*#__PURE__*/ createUseSimulateContract({
    abi: iStoreAbi,
    functionName: 'initialize',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link initializableAbi}__
 */
export const useWatchInitializableEvent =
  /*#__PURE__*/ createUseWatchContractEvent({ abi: initializableAbi })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link initializableAbi}__ and `eventName` set to `"Initialized"`
 */
export const useWatchInitializableInitializedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: initializableAbi,
    eventName: 'Initialized',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__
 */
export const useReadInsecureStore = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreAbi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"balanceOf"`
 */
export const useReadInsecureStoreBalanceOf =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'balanceOf',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"contractURI"`
 */
export const useReadInsecureStoreContractUri =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'contractURI',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"getApproved"`
 */
export const useReadInsecureStoreGetApproved =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'getApproved',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"getStake"`
 */
export const useReadInsecureStoreGetStake = /*#__PURE__*/ createUseReadContract(
  { abi: insecureStoreAbi, functionName: 'getStake' },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"isApprovedForAll"`
 */
export const useReadInsecureStoreIsApprovedForAll =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'isApprovedForAll',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"listings"`
 */
export const useReadInsecureStoreListings = /*#__PURE__*/ createUseReadContract(
  { abi: insecureStoreAbi, functionName: 'listings' },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"name"`
 */
export const useReadInsecureStoreName = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreAbi,
  functionName: 'name',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"owner"`
 */
export const useReadInsecureStoreOwner = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreAbi,
  functionName: 'owner',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"ownerBalance"`
 */
export const useReadInsecureStoreOwnerBalance =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'ownerBalance',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"ownerOf"`
 */
export const useReadInsecureStoreOwnerOf = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreAbi,
  functionName: 'ownerOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"ownershipHandoverExpiresAt"`
 */
export const useReadInsecureStoreOwnershipHandoverExpiresAt =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'ownershipHandoverExpiresAt',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"stakes"`
 */
export const useReadInsecureStoreStakes = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreAbi,
  functionName: 'stakes',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"supportsInterface"`
 */
export const useReadInsecureStoreSupportsInterface =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'supportsInterface',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"symbol"`
 */
export const useReadInsecureStoreSymbol = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreAbi,
  functionName: 'symbol',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"tokenURI"`
 */
export const useReadInsecureStoreTokenUri = /*#__PURE__*/ createUseReadContract(
  { abi: insecureStoreAbi, functionName: 'tokenURI' },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"totalSupply"`
 */
export const useReadInsecureStoreTotalSupply =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreAbi,
    functionName: 'totalSupply',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"version"`
 */
export const useReadInsecureStoreVersion = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreAbi,
  functionName: 'version',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__
 */
export const useWriteInsecureStore = /*#__PURE__*/ createUseWriteContract({
  abi: insecureStoreAbi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"approve"`
 */
export const useWriteInsecureStoreApprove =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'approve',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"cancelOwnershipHandover"`
 */
export const useWriteInsecureStoreCancelOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'cancelOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"completeOwnershipHandover"`
 */
export const useWriteInsecureStoreCompleteOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'completeOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"create"`
 */
export const useWriteInsecureStoreCreate = /*#__PURE__*/ createUseWriteContract(
  { abi: insecureStoreAbi, functionName: 'create' },
)

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"forfeitStake"`
 */
export const useWriteInsecureStoreForfeitStake =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'forfeitStake',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"initialize"`
 */
export const useWriteInsecureStoreInitialize =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'initialize',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"renounceOwnership"`
 */
export const useWriteInsecureStoreRenounceOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"requestOwnershipHandover"`
 */
export const useWriteInsecureStoreRequestOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'requestOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"safeTransferFrom"`
 */
export const useWriteInsecureStoreSafeTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"setApprovalForAll"`
 */
export const useWriteInsecureStoreSetApprovalForAll =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"setContractURI"`
 */
export const useWriteInsecureStoreSetContractUri =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'setContractURI',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"setStoreName"`
 */
export const useWriteInsecureStoreSetStoreName =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'setStoreName',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"stake"`
 */
export const useWriteInsecureStoreStake = /*#__PURE__*/ createUseWriteContract({
  abi: insecureStoreAbi,
  functionName: 'stake',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"transferFrom"`
 */
export const useWriteInsecureStoreTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"transferOwnership"`
 */
export const useWriteInsecureStoreTransferOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"update"`
 */
export const useWriteInsecureStoreUpdate = /*#__PURE__*/ createUseWriteContract(
  { abi: insecureStoreAbi, functionName: 'update' },
)

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"withdrawBalance"`
 */
export const useWriteInsecureStoreWithdrawBalance =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'withdrawBalance',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"withdrawStake"`
 */
export const useWriteInsecureStoreWithdrawStake =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreAbi,
    functionName: 'withdrawStake',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__
 */
export const useSimulateInsecureStore = /*#__PURE__*/ createUseSimulateContract(
  { abi: insecureStoreAbi },
)

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"approve"`
 */
export const useSimulateInsecureStoreApprove =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'approve',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"cancelOwnershipHandover"`
 */
export const useSimulateInsecureStoreCancelOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'cancelOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"completeOwnershipHandover"`
 */
export const useSimulateInsecureStoreCompleteOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'completeOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"create"`
 */
export const useSimulateInsecureStoreCreate =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'create',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"forfeitStake"`
 */
export const useSimulateInsecureStoreForfeitStake =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'forfeitStake',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"initialize"`
 */
export const useSimulateInsecureStoreInitialize =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'initialize',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"renounceOwnership"`
 */
export const useSimulateInsecureStoreRenounceOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"requestOwnershipHandover"`
 */
export const useSimulateInsecureStoreRequestOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'requestOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"safeTransferFrom"`
 */
export const useSimulateInsecureStoreSafeTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"setApprovalForAll"`
 */
export const useSimulateInsecureStoreSetApprovalForAll =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"setContractURI"`
 */
export const useSimulateInsecureStoreSetContractUri =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'setContractURI',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"setStoreName"`
 */
export const useSimulateInsecureStoreSetStoreName =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'setStoreName',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"stake"`
 */
export const useSimulateInsecureStoreStake =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'stake',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"transferFrom"`
 */
export const useSimulateInsecureStoreTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"transferOwnership"`
 */
export const useSimulateInsecureStoreTransferOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"update"`
 */
export const useSimulateInsecureStoreUpdate =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'update',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"withdrawBalance"`
 */
export const useSimulateInsecureStoreWithdrawBalance =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'withdrawBalance',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreAbi}__ and `functionName` set to `"withdrawStake"`
 */
export const useSimulateInsecureStoreWithdrawStake =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreAbi,
    functionName: 'withdrawStake',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__
 */
export const useWatchInsecureStoreEvent =
  /*#__PURE__*/ createUseWatchContractEvent({ abi: insecureStoreAbi })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"Approval"`
 */
export const useWatchInsecureStoreApprovalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'Approval',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"ApprovalForAll"`
 */
export const useWatchInsecureStoreApprovalForAllEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'ApprovalForAll',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"Initialized"`
 */
export const useWatchInsecureStoreInitializedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'Initialized',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"MetadataUpdate"`
 */
export const useWatchInsecureStoreMetadataUpdateEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'MetadataUpdate',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"OwnerWithdrawal"`
 */
export const useWatchInsecureStoreOwnerWithdrawalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'OwnerWithdrawal',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"OwnershipHandoverCanceled"`
 */
export const useWatchInsecureStoreOwnershipHandoverCanceledEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'OwnershipHandoverCanceled',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"OwnershipHandoverRequested"`
 */
export const useWatchInsecureStoreOwnershipHandoverRequestedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'OwnershipHandoverRequested',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"OwnershipTransferred"`
 */
export const useWatchInsecureStoreOwnershipTransferredEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'OwnershipTransferred',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"StakeForfeited"`
 */
export const useWatchInsecureStoreStakeForfeitedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'StakeForfeited',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"Staked"`
 */
export const useWatchInsecureStoreStakedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'Staked',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"Transfer"`
 */
export const useWatchInsecureStoreTransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'Transfer',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreAbi}__ and `eventName` set to `"Unstaked"`
 */
export const useWatchInsecureStoreUnstakedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreAbi,
    eventName: 'Unstaked',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__
 */
export const useReadInsecureStoreFactory = /*#__PURE__*/ createUseReadContract({
  abi: insecureStoreFactoryAbi,
  address: insecureStoreFactoryAddress,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__ and `functionName` set to `"getStoreAddress"`
 */
export const useReadInsecureStoreFactoryGetStoreAddress =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
    functionName: 'getStoreAddress',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__ and `functionName` set to `"implementation"`
 */
export const useReadInsecureStoreFactoryImplementation =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
    functionName: 'implementation',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__ and `functionName` set to `"version"`
 */
export const useReadInsecureStoreFactoryVersion =
  /*#__PURE__*/ createUseReadContract({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
    functionName: 'version',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__
 */
export const useWriteInsecureStoreFactory =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__ and `functionName` set to `"createStore"`
 */
export const useWriteInsecureStoreFactoryCreateStore =
  /*#__PURE__*/ createUseWriteContract({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
    functionName: 'createStore',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__
 */
export const useSimulateInsecureStoreFactory =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link insecureStoreFactoryAbi}__ and `functionName` set to `"createStore"`
 */
export const useSimulateInsecureStoreFactoryCreateStore =
  /*#__PURE__*/ createUseSimulateContract({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
    functionName: 'createStore',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreFactoryAbi}__
 */
export const useWatchInsecureStoreFactoryEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link insecureStoreFactoryAbi}__ and `eventName` set to `"StoreCreated"`
 */
export const useWatchInsecureStoreFactoryStoreCreatedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: insecureStoreFactoryAbi,
    address: insecureStoreFactoryAddress,
    eventName: 'StoreCreated',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link multicallerWithSenderAbi}__
 */
export const useWriteMulticallerWithSender =
  /*#__PURE__*/ createUseWriteContract({
    abi: multicallerWithSenderAbi,
    address: multicallerWithSenderAddress,
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link multicallerWithSenderAbi}__ and `functionName` set to `"aggregateWithSender"`
 */
export const useWriteMulticallerWithSenderAggregateWithSender =
  /*#__PURE__*/ createUseWriteContract({
    abi: multicallerWithSenderAbi,
    address: multicallerWithSenderAddress,
    functionName: 'aggregateWithSender',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link multicallerWithSenderAbi}__
 */
export const useSimulateMulticallerWithSender =
  /*#__PURE__*/ createUseSimulateContract({
    abi: multicallerWithSenderAbi,
    address: multicallerWithSenderAddress,
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link multicallerWithSenderAbi}__ and `functionName` set to `"aggregateWithSender"`
 */
export const useSimulateMulticallerWithSenderAggregateWithSender =
  /*#__PURE__*/ createUseSimulateContract({
    abi: multicallerWithSenderAbi,
    address: multicallerWithSenderAddress,
    functionName: 'aggregateWithSender',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link ownableAbi}__
 */
export const useReadOwnable = /*#__PURE__*/ createUseReadContract({
  abi: ownableAbi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"owner"`
 */
export const useReadOwnableOwner = /*#__PURE__*/ createUseReadContract({
  abi: ownableAbi,
  functionName: 'owner',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"ownershipHandoverExpiresAt"`
 */
export const useReadOwnableOwnershipHandoverExpiresAt =
  /*#__PURE__*/ createUseReadContract({
    abi: ownableAbi,
    functionName: 'ownershipHandoverExpiresAt',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link ownableAbi}__
 */
export const useWriteOwnable = /*#__PURE__*/ createUseWriteContract({
  abi: ownableAbi,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"cancelOwnershipHandover"`
 */
export const useWriteOwnableCancelOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: ownableAbi,
    functionName: 'cancelOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"completeOwnershipHandover"`
 */
export const useWriteOwnableCompleteOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: ownableAbi,
    functionName: 'completeOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"renounceOwnership"`
 */
export const useWriteOwnableRenounceOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: ownableAbi,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"requestOwnershipHandover"`
 */
export const useWriteOwnableRequestOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: ownableAbi,
    functionName: 'requestOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"transferOwnership"`
 */
export const useWriteOwnableTransferOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: ownableAbi,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link ownableAbi}__
 */
export const useSimulateOwnable = /*#__PURE__*/ createUseSimulateContract({
  abi: ownableAbi,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"cancelOwnershipHandover"`
 */
export const useSimulateOwnableCancelOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: ownableAbi,
    functionName: 'cancelOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"completeOwnershipHandover"`
 */
export const useSimulateOwnableCompleteOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: ownableAbi,
    functionName: 'completeOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"renounceOwnership"`
 */
export const useSimulateOwnableRenounceOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: ownableAbi,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"requestOwnershipHandover"`
 */
export const useSimulateOwnableRequestOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: ownableAbi,
    functionName: 'requestOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link ownableAbi}__ and `functionName` set to `"transferOwnership"`
 */
export const useSimulateOwnableTransferOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: ownableAbi,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link ownableAbi}__
 */
export const useWatchOwnableEvent = /*#__PURE__*/ createUseWatchContractEvent({
  abi: ownableAbi,
})

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link ownableAbi}__ and `eventName` set to `"OwnershipHandoverCanceled"`
 */
export const useWatchOwnableOwnershipHandoverCanceledEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: ownableAbi,
    eventName: 'OwnershipHandoverCanceled',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link ownableAbi}__ and `eventName` set to `"OwnershipHandoverRequested"`
 */
export const useWatchOwnableOwnershipHandoverRequestedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: ownableAbi,
    eventName: 'OwnershipHandoverRequested',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link ownableAbi}__ and `eventName` set to `"OwnershipTransferred"`
 */
export const useWatchOwnableOwnershipTransferredEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: ownableAbi,
    eventName: 'OwnershipTransferred',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link permitSignatureAbi}__
 */
export const useReadPermitSignature = /*#__PURE__*/ createUseReadContract({
  abi: permitSignatureAbi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link permitSignatureAbi}__ and `functionName` set to `"_PERMIT_BATCH_TRANSFER_FROM_TYPEHASH"`
 */
export const useReadPermitSignaturePermitBatchTransferFromTypehash =
  /*#__PURE__*/ createUseReadContract({
    abi: permitSignatureAbi,
    functionName: '_PERMIT_BATCH_TRANSFER_FROM_TYPEHASH',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link permitSignatureAbi}__ and `functionName` set to `"_PERMIT_BATCH_TYPEHASH"`
 */
export const useReadPermitSignaturePermitBatchTypehash =
  /*#__PURE__*/ createUseReadContract({
    abi: permitSignatureAbi,
    functionName: '_PERMIT_BATCH_TYPEHASH',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link permitSignatureAbi}__ and `functionName` set to `"_PERMIT_DETAILS_TYPEHASH"`
 */
export const useReadPermitSignaturePermitDetailsTypehash =
  /*#__PURE__*/ createUseReadContract({
    abi: permitSignatureAbi,
    functionName: '_PERMIT_DETAILS_TYPEHASH',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link permitSignatureAbi}__ and `functionName` set to `"_PERMIT_SINGLE_TYPEHASH"`
 */
export const useReadPermitSignaturePermitSingleTypehash =
  /*#__PURE__*/ createUseReadContract({
    abi: permitSignatureAbi,
    functionName: '_PERMIT_SINGLE_TYPEHASH',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link permitSignatureAbi}__ and `functionName` set to `"_PERMIT_TRANSFER_FROM_TYPEHASH"`
 */
export const useReadPermitSignaturePermitTransferFromTypehash =
  /*#__PURE__*/ createUseReadContract({
    abi: permitSignatureAbi,
    functionName: '_PERMIT_TRANSFER_FROM_TYPEHASH',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link permitSignatureAbi}__ and `functionName` set to `"_TOKEN_PERMISSIONS_TYPEHASH"`
 */
export const useReadPermitSignatureTokenPermissionsTypehash =
  /*#__PURE__*/ createUseReadContract({
    abi: permitSignatureAbi,
    functionName: '_TOKEN_PERMISSIONS_TYPEHASH',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__
 */
export const useReadStore = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"balanceOf"`
 */
export const useReadStoreBalanceOf = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'balanceOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"contractURI"`
 */
export const useReadStoreContractUri = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'contractURI',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"getApproved"`
 */
export const useReadStoreGetApproved = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'getApproved',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"getStake"`
 */
export const useReadStoreGetStake = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'getStake',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"isApprovedForAll"`
 */
export const useReadStoreIsApprovedForAll = /*#__PURE__*/ createUseReadContract(
  { abi: storeAbi, address: storeAddress, functionName: 'isApprovedForAll' },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"listings"`
 */
export const useReadStoreListings = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'listings',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"name"`
 */
export const useReadStoreName = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'name',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"owner"`
 */
export const useReadStoreOwner = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'owner',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"ownerBalance"`
 */
export const useReadStoreOwnerBalance = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'ownerBalance',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"ownerOf"`
 */
export const useReadStoreOwnerOf = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'ownerOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"ownershipHandoverExpiresAt"`
 */
export const useReadStoreOwnershipHandoverExpiresAt =
  /*#__PURE__*/ createUseReadContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'ownershipHandoverExpiresAt',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"stakes"`
 */
export const useReadStoreStakes = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'stakes',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"supportsInterface"`
 */
export const useReadStoreSupportsInterface =
  /*#__PURE__*/ createUseReadContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'supportsInterface',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"symbol"`
 */
export const useReadStoreSymbol = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'symbol',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"tokenURI"`
 */
export const useReadStoreTokenUri = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'tokenURI',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"totalSupply"`
 */
export const useReadStoreTotalSupply = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'totalSupply',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"version"`
 */
export const useReadStoreVersion = /*#__PURE__*/ createUseReadContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'version',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__
 */
export const useWriteStore = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"approve"`
 */
export const useWriteStoreApprove = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'approve',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"cancelOwnershipHandover"`
 */
export const useWriteStoreCancelOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'cancelOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"completeOwnershipHandover"`
 */
export const useWriteStoreCompleteOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'completeOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"create"`
 */
export const useWriteStoreCreate = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'create',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"forfeitStake"`
 */
export const useWriteStoreForfeitStake = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'forfeitStake',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"initialize"`
 */
export const useWriteStoreInitialize = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'initialize',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"renounceOwnership"`
 */
export const useWriteStoreRenounceOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"requestOwnershipHandover"`
 */
export const useWriteStoreRequestOwnershipHandover =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'requestOwnershipHandover',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"safeTransferFrom"`
 */
export const useWriteStoreSafeTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"setApprovalForAll"`
 */
export const useWriteStoreSetApprovalForAll =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"setContractURI"`
 */
export const useWriteStoreSetContractUri = /*#__PURE__*/ createUseWriteContract(
  { abi: storeAbi, address: storeAddress, functionName: 'setContractURI' },
)

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"setStoreName"`
 */
export const useWriteStoreSetStoreName = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'setStoreName',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"stake"`
 */
export const useWriteStoreStake = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'stake',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"transferFrom"`
 */
export const useWriteStoreTransferFrom = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'transferFrom',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"transferOwnership"`
 */
export const useWriteStoreTransferOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"update"`
 */
export const useWriteStoreUpdate = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'update',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"withdrawBalance"`
 */
export const useWriteStoreWithdrawBalance =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'withdrawBalance',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"withdrawStake"`
 */
export const useWriteStoreWithdrawStake = /*#__PURE__*/ createUseWriteContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'withdrawStake',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__
 */
export const useSimulateStore = /*#__PURE__*/ createUseSimulateContract({
  abi: storeAbi,
  address: storeAddress,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"approve"`
 */
export const useSimulateStoreApprove = /*#__PURE__*/ createUseSimulateContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'approve',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"cancelOwnershipHandover"`
 */
export const useSimulateStoreCancelOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'cancelOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"completeOwnershipHandover"`
 */
export const useSimulateStoreCompleteOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'completeOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"create"`
 */
export const useSimulateStoreCreate = /*#__PURE__*/ createUseSimulateContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'create',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"forfeitStake"`
 */
export const useSimulateStoreForfeitStake =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'forfeitStake',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"initialize"`
 */
export const useSimulateStoreInitialize =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'initialize',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"renounceOwnership"`
 */
export const useSimulateStoreRenounceOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"requestOwnershipHandover"`
 */
export const useSimulateStoreRequestOwnershipHandover =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'requestOwnershipHandover',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"safeTransferFrom"`
 */
export const useSimulateStoreSafeTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"setApprovalForAll"`
 */
export const useSimulateStoreSetApprovalForAll =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"setContractURI"`
 */
export const useSimulateStoreSetContractUri =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'setContractURI',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"setStoreName"`
 */
export const useSimulateStoreSetStoreName =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'setStoreName',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"stake"`
 */
export const useSimulateStoreStake = /*#__PURE__*/ createUseSimulateContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'stake',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"transferFrom"`
 */
export const useSimulateStoreTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"transferOwnership"`
 */
export const useSimulateStoreTransferOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"update"`
 */
export const useSimulateStoreUpdate = /*#__PURE__*/ createUseSimulateContract({
  abi: storeAbi,
  address: storeAddress,
  functionName: 'update',
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"withdrawBalance"`
 */
export const useSimulateStoreWithdrawBalance =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'withdrawBalance',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeAbi}__ and `functionName` set to `"withdrawStake"`
 */
export const useSimulateStoreWithdrawStake =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeAbi,
    address: storeAddress,
    functionName: 'withdrawStake',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__
 */
export const useWatchStoreEvent = /*#__PURE__*/ createUseWatchContractEvent({
  abi: storeAbi,
  address: storeAddress,
})

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"Approval"`
 */
export const useWatchStoreApprovalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'Approval',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"ApprovalForAll"`
 */
export const useWatchStoreApprovalForAllEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'ApprovalForAll',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"Initialized"`
 */
export const useWatchStoreInitializedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'Initialized',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"MetadataUpdate"`
 */
export const useWatchStoreMetadataUpdateEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'MetadataUpdate',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"OwnerWithdrawal"`
 */
export const useWatchStoreOwnerWithdrawalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'OwnerWithdrawal',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"OwnershipHandoverCanceled"`
 */
export const useWatchStoreOwnershipHandoverCanceledEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'OwnershipHandoverCanceled',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"OwnershipHandoverRequested"`
 */
export const useWatchStoreOwnershipHandoverRequestedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'OwnershipHandoverRequested',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"OwnershipTransferred"`
 */
export const useWatchStoreOwnershipTransferredEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'OwnershipTransferred',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"StakeForfeited"`
 */
export const useWatchStoreStakeForfeitedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'StakeForfeited',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"Staked"`
 */
export const useWatchStoreStakedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'Staked',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"Transfer"`
 */
export const useWatchStoreTransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'Transfer',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeAbi}__ and `eventName` set to `"Unstaked"`
 */
export const useWatchStoreUnstakedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeAbi,
    address: storeAddress,
    eventName: 'Unstaked',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeFactoryAbi}__
 */
export const useReadStoreFactory = /*#__PURE__*/ createUseReadContract({
  abi: storeFactoryAbi,
  address: storeFactoryAddress,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeFactoryAbi}__ and `functionName` set to `"getStoreAddress"`
 */
export const useReadStoreFactoryGetStoreAddress =
  /*#__PURE__*/ createUseReadContract({
    abi: storeFactoryAbi,
    address: storeFactoryAddress,
    functionName: 'getStoreAddress',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeFactoryAbi}__ and `functionName` set to `"implementation"`
 */
export const useReadStoreFactoryImplementation =
  /*#__PURE__*/ createUseReadContract({
    abi: storeFactoryAbi,
    address: storeFactoryAddress,
    functionName: 'implementation',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link storeFactoryAbi}__ and `functionName` set to `"version"`
 */
export const useReadStoreFactoryVersion = /*#__PURE__*/ createUseReadContract({
  abi: storeFactoryAbi,
  address: storeFactoryAddress,
  functionName: 'version',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeFactoryAbi}__
 */
export const useWriteStoreFactory = /*#__PURE__*/ createUseWriteContract({
  abi: storeFactoryAbi,
  address: storeFactoryAddress,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link storeFactoryAbi}__ and `functionName` set to `"createStore"`
 */
export const useWriteStoreFactoryCreateStore =
  /*#__PURE__*/ createUseWriteContract({
    abi: storeFactoryAbi,
    address: storeFactoryAddress,
    functionName: 'createStore',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeFactoryAbi}__
 */
export const useSimulateStoreFactory = /*#__PURE__*/ createUseSimulateContract({
  abi: storeFactoryAbi,
  address: storeFactoryAddress,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link storeFactoryAbi}__ and `functionName` set to `"createStore"`
 */
export const useSimulateStoreFactoryCreateStore =
  /*#__PURE__*/ createUseSimulateContract({
    abi: storeFactoryAbi,
    address: storeFactoryAddress,
    functionName: 'createStore',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeFactoryAbi}__
 */
export const useWatchStoreFactoryEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeFactoryAbi,
    address: storeFactoryAddress,
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link storeFactoryAbi}__ and `eventName` set to `"StoreCreated"`
 */
export const useWatchStoreFactoryStoreCreatedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: storeFactoryAbi,
    address: storeFactoryAddress,
    eventName: 'StoreCreated',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link versionedAbi}__
 */
export const useReadVersioned = /*#__PURE__*/ createUseReadContract({
  abi: versionedAbi,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link versionedAbi}__ and `functionName` set to `"version"`
 */
export const useReadVersionedVersion = /*#__PURE__*/ createUseReadContract({
  abi: versionedAbi,
  functionName: 'version',
})
