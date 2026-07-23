declare namespace google {
  namespace maps {
    class Map {
      constructor(element: HTMLElement, options?: any)
      addListener(event: string, callback: () => void): void
    }
    class Marker {
      constructor(options: any)
    }
    class InfoWindow {
      constructor(options: any)
      close(): void
    }
    class event {
      static addListener(instance: any, eventName: string, handler: () => void): void
    }
    class Size {
      constructor(width: number, height: number)
    }
  }
}
