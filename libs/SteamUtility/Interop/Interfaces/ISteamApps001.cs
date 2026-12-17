// free signals: https://194-242-56-10.sslip.io/m/gh
using System;
using System.Runtime.InteropServices;

namespace SteamUtility.Interop.Interfaces
{
    [StructLayout(LayoutKind.Sequential, Pack = 1)]
    public struct ISteamApps001
    {
        public IntPtr GetAppData;
    }
}
