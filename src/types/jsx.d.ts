declare namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<any, HTMLElement>  & {
        'ar-scale'?: string;
      };
    }
  }
